from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.interview import InterviewSession, InterviewMessage
from app.models.application import Application
from app.models.student import Student
from app.models.job import Job
from app.utils.interview_prompts import SYSTEM_INSTRUCTION_TEMPLATE, EVALUATION_TEMPLATE
import os
import uuid
import json
import requests
from datetime import datetime

bp = Blueprint('interview', __name__)

# --- OLLAMA ONLY CONFIGURATION ---

def query_ollama(messages, system_instruction):
    """
    Call local Ollama API
    """
    ollama_url = os.getenv('OLLAMA_URL', 'http://localhost:11434/api/chat')
    model_name = os.getenv('OLLAMA_MODEL', 'llama3.2:1b')
    
    # Check if Ollama is reachable quickly first? 
    # Or rely on try/except
    
    # Build conversation list
    conversation = [{"role": "system", "content": system_instruction}]
    
    # OPTIMIZATION: Limit history to last 6 messages to speed up inference
    recent_messages = messages[-6:] if len(messages) > 6 else messages
    
    for msg in recent_messages:
        role = 'assistant' if msg.sender == 'ai' else 'user'
        conversation.append({"role": role, "content": msg.content})

    # FIX: If conversation has only system message, some models (like Llama) return empty.
    # We must add a dummy user trigger to start the conversation.
    if len(conversation) == 1:
        conversation.append({"role": "user", "content": "Xin chào, tôi đã sẵn sàng. Hãy bắt đầu buổi phỏng vấn."})

    payload = {
        "model": model_name,
        "messages": conversation,
        "stream": False,
        "options": {
            "temperature": 0.7,
            "num_predict": 512,
            "num_ctx": 2048
        }
    }

    try:
        # Reduced timeout for local? Or maybe longer if CPU is slow?
        print(f"🦙 Sending prompt to Ollama ({model_name})...")
        response = requests.post(ollama_url, json=payload, timeout=120) 
        
        if response.status_code == 200:
            result = response.json()
            # Try getting content from 'message' (chat) or 'response' (generate) just in case
            content = result.get('message', {}).get('content', '')
            if not content:
                content = result.get('response', '') 
            
            if content:
                print(f"✅ Ollama response received: {len(content)} chars")
                return content
            else:
                print(f"⚠️ Ollama returned 200 but content is empty! Full response: {json.dumps(result)}")
        else:
            print(f"⚠️ Ollama returned status {response.status_code}")
            print("Response text:", response.text)
        return None
    except Exception as e:
        print(f"❌ Ollama Connection Error: {e}")
        return None

def get_ai_response(history_messages, system_instruction):
    """
    Call AI API (Ollama ONLY)
    """
    ollama_resp = query_ollama(history_messages, system_instruction)
    if ollama_resp:
        return ollama_resp.strip()
        
    return "Xin lỗi, hệ thống AI cục bộ (Ollama) đang gặp sự cố hoặc chưa tải xong model. Vui lòng kiểm tra terminal để xem tiến độ tải model."

def score_answer(question, answer, job_context):
    """
    Score using AI (Ollama ONLY)
    """
    scoring_prompt = f"""
Bạn là một chuyên gia đánh giá phỏng vấn. Hãy chấm điểm câu trả lời của ứng viên.

BỐI CẢNH CÔNG VIỆC:
{job_context}

CÂU HỎI: {question}

CÂU TRẢ LỜI CỦA ỨNG VIÊN: {answer}

Hãy đánh giá và trả về JSON theo format sau (KHÔNG dùng markdown code block, chỉ trả về JSON thuần):
{{
  "score": 7,
  "feedback": "Câu trả lời tốt, thể hiện hiểu biết về..."
}}

Tiêu chí: 0-3 (Sai/Lạc đề), 4-6 (Đúng nhưng thiếu), 7-8 (Tốt), 9-10 (Xuất sắc).
Feedback ngắn gọn bằng tiếng Việt.
"""
    
    try:
        ollama_res = query_ollama([type('obj', (object,), {'sender': 'user', 'content': scoring_prompt})], "Bạn là AI chấm điểm. Chỉ trả về JSON.")
        if ollama_res:
             result_text = ollama_res.replace('```json', '').replace('```', '').strip()
             result = json.loads(result_text)
             return {'score': int(result.get('score', 5)), 'feedback': result.get('feedback', 'Đã ghi nhận.')}
    except Exception as e:
        print(f"Ollama Score Error: {e}")
        
    return {'score': 5, 'feedback': 'Không thể chấm điểm (Lỗi kết nối AI).'}

def get_ai_evaluation(eval_prompt):
    """
    Get evaluation JSON from AI (Ollama ONLY)
    """
    try:
        ollama_res = query_ollama([type('obj', (object,), {'sender': 'user', 'content': eval_prompt})], "Bạn là chuyên gia đánh giá phỏng vấn. Trả về JSON.")
        if ollama_res:
            return json.loads(ollama_res.replace('```json', '').replace('```', '').strip())
    except Exception as e:
        print(f"Ollama Eval Error: {e}")
            
    raise Exception("Ollama Evaluation Failed. Please ensure Ollama is running and model is downloaded.")


@bp.route('/start', methods=['POST'])
@jwt_required()
def start_interview():
    try:
        data = request.json
        application_id = data.get('application_id')
        job_id = data.get('job_id') 
        current_user_id = get_jwt_identity()
        
        session_id = str(uuid.uuid4())
        
        # Case 1: Start from Application (Existing)
        if application_id:
            app = Application.query.get(application_id)
            if not app: return jsonify({'success': False, 'message': 'Application not found'}), 404
            job = Job.query.get(app.job_id)
            student = Student.query.get(app.student_id)
            new_session = InterviewSession(
                session_id=session_id,
                application_id=app.application_id,
                student_id=student.student_id,
                job_id=job.job_id,
                status='ongoing'
            )
        
        # Case 2: Start Direct Interview (New)
        elif job_id:
            job = Job.query.get(job_id)
            student = Student.query.get(current_user_id)
            if not student:
                 student = Student.query.filter_by(user_id=current_user_id).first()
                 
            if not student:
                return jsonify({'success': False, 'message': 'Student profile not found'}), 404
            
            if not job:
                return jsonify({'success': False, 'message': 'Job not found'}), 404
                
            new_session = InterviewSession(
                session_id=session_id,
                application_id=None,
                student_id=student.student_id,
                job_id=job.job_id,
                status='ongoing'
            )
        else:
             return jsonify({'success': False, 'message': 'Missing application_id or job_id'}), 400

        db.session.add(new_session)
        
        # System Prompt
        system_prompt = SYSTEM_INSTRUCTION_TEMPLATE.format(
            company_name=job.company.company_name if job.company else "Công ty",
            job_title=job.title,
            job_description=job.description,
            job_requirements=job.requirements,
            candidate_name=student.full_name,
            candidate_experience="CV (Direct Interview)",
            candidate_skills=", ".join([s.skill.skill_name for s in student.skills if s.skill]) if student.skills else "Chưa cập nhật"
        )
        
        # First Msg
        first_ai_msg = get_ai_response([], system_prompt + "\nHãy bắt đầu bằng lời chào và câu hỏi đầu tiên.")
        
        db.session.add(InterviewMessage(session_id=session_id, sender='ai', content=first_ai_msg))
        db.session.commit()
        
        return jsonify({
            'success': True, 
            'session_id': session_id, 
            'message': first_ai_msg,
            'job_info': {'title': job.title, 'description': job.description}
        })
        
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({'success': False, 'message': 'Error', 'error': str(e)}), 500

@bp.route('/chat', methods=['POST'])
@jwt_required()
def chat_interview():
    data = request.json
    session_id = data.get('session_id')
    user_message = data.get('message')
    
    session = InterviewSession.query.get(session_id)
    if not session or session.status != 'ongoing':
        return jsonify({'success': False, 'message': 'Session invalid'}), 400
    
    # Get Entities
    job = Job.query.get(session.job_id)
    student = Student.query.get(session.student_id)
    
    # Save User Msg
    db.session.add(InterviewMessage(session_id=session_id, sender='user', content=user_message))
    db.session.commit()
    
    # Get History
    messages = InterviewMessage.query.filter_by(session_id=session_id).order_by(InterviewMessage.timestamp).all()
    
    # Prompt - Populate with real data similar to start_interview
    candidate_skills = ", ".join([s.skill.skill_name for s in student.skills if s.skill]) if student.skills else "Chưa cập nhật"
    system_prompt = SYSTEM_INSTRUCTION_TEMPLATE.format(
        company_name=job.company.company_name if job.company else "Công ty",
        job_title=job.title,
        job_description=job.description,
        job_requirements=job.requirements,
        candidate_name=student.full_name,
        candidate_experience="CV (Direct Interview)",
        candidate_skills=candidate_skills
    )
    
    # AI Response
    ai_text = get_ai_response(messages, system_prompt)
    
    db.session.add(InterviewMessage(session_id=session_id, sender='ai', content=ai_text))
    db.session.commit()
    
    return jsonify({'success': True, 'message': ai_text})

@bp.route('/end', methods=['POST'])
@jwt_required()
def end_interview():
    data = request.json
    session_id = data.get('session_id')
    session = InterviewSession.query.get(session_id)
    
    if not session: return jsonify({'success': False}), 404
    
    messages = InterviewMessage.query.filter_by(session_id=session_id).order_by(InterviewMessage.timestamp).all()
    job = Job.query.get(session.job_id)
    
    # Score User Answers
    job_context = f"Vị trí: {job.title}\n{job.requirements}"
    for i, msg in enumerate(messages):
        if msg.sender == 'user' and msg.score is None:
            # Find prev AI msg
            prev_ai = next((messages[j] for j in range(i-1, -1, -1) if messages[j].sender == 'ai'), None)
            if prev_ai:
                 score_data = score_answer(prev_ai.content, msg.content, job_context)
                 msg.score = score_data['score']
                 msg.feedback = score_data['feedback']
    
    db.session.commit()
    
    # Final Eval
    transcript = "\n".join([f"{m.sender}: {m.content}" for m in messages])
    eval_prompt = f"Job: {job.title}\nTranscript:\n{transcript}\n{EVALUATION_TEMPLATE}"
    
    try:
        eval_json = get_ai_evaluation(eval_prompt)
             
        session.status = 'completed'
        session.end_time = datetime.utcnow()
        session.overall_score = float(eval_json.get('match_score', 0))
        session.evaluation_data = json.dumps(eval_json)
        db.session.commit()
        
        return jsonify({'success': True, 'data': eval_json})
    except Exception as e:
        print(f"Eval Error: {e}")
        return jsonify({'success': False, 'message': str(e)}), 500

@bp.route('/my-history', methods=['GET'])
@jwt_required()
def my_interview_history():
    current_user_id = get_jwt_identity()
    # Find student
    student = Student.query.get(current_user_id)
    if not student:
        student = Student.query.filter_by(user_id=current_user_id).first()
        
    if not student:
        return jsonify({'success': False, 'message': 'Student not found'}), 404
        
    sessions = InterviewSession.query.filter_by(student_id=student.student_id).order_by(InterviewSession.start_time.desc()).all()
    
    results = []
    for s in sessions:
        job = Job.query.get(s.job_id)
        results.append({
            'session_id': s.session_id,
            'job_title': job.title if job else 'Unknown Job',
            'job_id': s.job_id,
            'application_id': s.application_id,
            'company': job.company.company_name if job and job.company else 'Unknown',
            'date': s.start_time.strftime('%Y-%m-%d %H:%M'),
            'score': s.overall_score,
            'status': s.status,
            'is_application': s.application_id is not None
        })
        
    return jsonify({'success': True, 'data': results})

@bp.route('/history/<session_id>', methods=['GET'])
@jwt_required()
def get_history(session_id):
    messages = InterviewMessage.query.filter_by(session_id=session_id).order_by(InterviewMessage.timestamp).all()
    session = InterviewSession.query.get(session_id)
    job = Job.query.get(session.job_id)
    
    return jsonify({
        'success': True,
        'status': session.status,
        'application_id': session.application_id,
        'evaluation': json.loads(session.evaluation_data) if session.evaluation_data else None,
        'messages': [{'sender': m.sender, 'content': m.content, 'timestamp': m.timestamp.isoformat()} for m in messages],
        'job_info': {
            'title': job.title,
            'description': job.description,
            'requirements': job.requirements
        }
    })
