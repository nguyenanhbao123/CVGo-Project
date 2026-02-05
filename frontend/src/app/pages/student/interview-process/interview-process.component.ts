import { Component, ElementRef, OnInit, ViewChild, inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { InterviewService, InterviewMessage } from '../../../core/services/interview.service';
import { ToastrService } from 'ngx-toastr';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
    selector: 'app-interview-process',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule, MatButtonModule, MatProgressSpinnerModule, MatTooltipModule],
    templateUrl: './interview-process.component.html',
    styleUrls: ['./interview-process.component.scss']
})
export class InterviewProcessComponent implements OnInit, OnDestroy {
    // Services
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private interviewService = inject(InterviewService);
    private toastr = inject(ToastrService);
    private platformId = inject(PLATFORM_ID);

    // State
    applicationId: string | null = null;
    jobId: string | null = null;
    sessionId: string | null = null;
    messages: InterviewMessage[] = [];
    status: 'initializing' | 'ongoing' | 'processing' | 'completed' = 'initializing';
    isJoined = false;
    isRecording = false;
    isConfirming = false; // Trạng thái chờ xác nhận
    sendTimer: any; // Timer gửi tự động

    evaluationResult: any = null;

    userInput: string = '';
    currentCaption: string = '';

    // Job Info for Context Screen
    jobInfo: any = null;
    lastAiMessage: string = ''; // Để replay
    questionCount: number = 0; // Track number of questions asked
    MAX_QUESTIONS: number = 3; // End after 3 questions

    // Webcam
    webcamStream: MediaStream | null = null;
    @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
    isCameraOn = true;

    // Voice & TTS
    recognition: any;
    synth: SpeechSynthesis | null = null;
    aiSpeaking = false;
    voiceSettings: any = null;

    @ViewChild('chatContainer') chatContainer!: ElementRef;

    ngOnInit() {
        if (isPlatformBrowser(this.platformId)) {
            this.synth = window.speechSynthesis;
            this.initVoiceRecognition();
            this.loadVoice();
        }

        this.applicationId = this.route.snapshot.paramMap.get('applicationId');
        this.jobId = this.route.snapshot.paramMap.get('jobId'); // Check for jobId
        const sessionIdParam = this.route.snapshot.paramMap.get('sessionId');

        if (this.applicationId || this.jobId || sessionIdParam) {
            if (sessionIdParam) {
                this.sessionId = sessionIdParam;
                this.loadHistory(sessionIdParam);
            }
            if (isPlatformBrowser(this.platformId)) {
                this.startCamera();
            }
        } else {
            this.toastr.error('Không tìm thấy thông tin phỏng vấn');
            this.router.navigate(['/student/my-applications']);
        }
    }
    // ... (lines 80-217 unchanged)

    // ...

    // --- Webcam Logic ---
    async startCamera() {
        if (!isPlatformBrowser(this.platformId)) return;

        try {
            this.webcamStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            if (this.videoElement) {
                this.videoElement.nativeElement.srcObject = this.webcamStream;
            }
            this.isCameraOn = true;
        } catch (err) {
            console.error('Cannot access camera:', err);
            this.toastr.warning('Không thể truy cập Webcam. Vui lòng cấp quyền.');
            this.isCameraOn = false;
        }
    }
    // ...
    // --- Voice Recognition (STT) ---
    initVoiceRecognition() {
        if (!isPlatformBrowser(this.platformId)) return;

        const { webkitSpeechRecognition, SpeechRecognition } = window as any;
        if (webkitSpeechRecognition || SpeechRecognition) {
            const SpeechRecognitionObj = webkitSpeechRecognition || SpeechRecognition;
            this.recognition = new SpeechRecognitionObj();
            this.recognition.lang = 'vi-VN';
            this.recognition.continuous = false;
            this.recognition.interimResults = true;

            this.recognition.onstart = () => {
                this.isRecording = true;
                this.currentCaption = 'Đang nghe bạn nói...';
                this.isConfirming = false;
                clearTimeout(this.sendTimer);
            };

            this.recognition.onend = () => {
                this.isRecording = false;
                if (this.userInput.trim().length > 1) {
                    // Chuyển sang chế độ xác nhận
                    this.isConfirming = true;
                    this.currentCaption = ''; // Clear caption để hiển thị input box

                    // Tự động gửi sau 5s nếu không ai chạm vào
                    this.sendTimer = setTimeout(() => {
                        if (this.isConfirming) {
                            this.sendMessage();
                        }
                    }, 5000);

                    this.toastr.info('Tự động gửi trong 5s. Nhấn vào khung chat để sửa!', '', { timeOut: 5000 });
                } else {
                    this.currentCaption = '';
                }
            };

            this.recognition.onresult = (event: any) => {
                let transcript = event.results[0][0].transcript;
                // --- QUICK FIX FOR VIETNAMESE PUNCTUATION ---
                transcript = transcript.replace(/ phẩy/gi, ',').replace(/ chấm/gi, '.');

                // Hiển thị tạm thời
                this.userInput = transcript;
                this.currentCaption = transcript;
            };
        }
    }
    // ... (lines 70-217 unchanged)

    // --- Interview API Logic ---
    initInterview() {
        // If sessionId is already loaded (Viewing History), do not start new.
        if (this.sessionId && this.status !== 'initializing') return;

        if (!this.applicationId && !this.jobId && !this.sessionId) return;
        this.status = 'initializing';

        let startObservable;
        if (this.applicationId) {
            startObservable = this.interviewService.startInterview(this.applicationId);
        } else if (this.jobId) {
            startObservable = this.interviewService.startDirectInterview(this.jobId);
        }

        if (startObservable) {
            startObservable.subscribe({
                next: (res: any) => {
                    if (res.success) {
                        this.sessionId = res.session_id;
                        this.jobInfo = res.job_info;

                        const aiMsg = res.message;
                        this.messages.push({ sender: 'ai', content: aiMsg, timestamp: new Date().toISOString() });
                        this.lastAiMessage = aiMsg;

                        this.status = 'ongoing';

                        // Delay speak slightly to ensure UI is ready
                        setTimeout(() => this.speak(aiMsg), 500);
                    }
                },
                error: (err: any) => {
                    console.error(err);
                    this.toastr.error('Lỗi khởi tạo phỏng vấn');
                    this.status = 'initializing'; // Reset status on error
                }
            });
        }
    }

    loadHistory(sessionId: string) {
        this.toastr.info("Đang tải lịch sử phỏng vấn...");
        this.isJoined = true; // Show chat interface immediately
        this.interviewService.getHistory(sessionId).subscribe({
            next: (res: any) => {
                if (res.success) {
                    this.status = res.status;
                    this.messages = res.messages || [];
                    this.jobInfo = res.job_info; // Load job info from history
                    this.applicationId = res.application_id;

                    if (res.evaluation) {
                        this.evaluationResult = res.evaluation;
                        this.status = 'completed'; // Ensure completed if eval exists
                    }
                    if (this.messages.length > 0) {
                        // Find last AI message
                        const lastAi = [...this.messages].reverse().find(m => m.sender === 'ai');
                        if (lastAi) this.lastAiMessage = lastAi.content;
                    }
                }
            },
            error: (err) => {
                this.toastr.error("Không thể tải lịch sử phỏng vấn");
            }
        });
    }

    joinInterview() {
        this.toastr.info('Đang kết nối với AI Interviewer...');
        this.isJoined = true;
        this.initInterview();
    }

    ngOnDestroy() {
        this.stopCamera();
        this.stopSpeaking();
    }

    // --- Webcam Logic ---


    stopCamera() {
        if (this.webcamStream) {
            this.webcamStream.getTracks().forEach(track => track.stop());
            this.webcamStream = null;
            this.isCameraOn = false;
        }
    }

    // --- Voice Logic (TTS) ---
    loadVoice() {
        if (!this.synth) return;
        const setVoice = () => {
            if (!this.synth) return;
            const voices = this.synth.getVoices();
            // Google Tiếng Việt is best
            this.voiceSettings = voices.find(v => v.lang.includes('vi') && v.name.includes('Google')) ||
                voices.find(v => v.lang.includes('vi')) ||
                voices.find(v => v.lang.includes('en'));
        };
        if (this.synth.onvoiceschanged !== undefined) {
            this.synth.onvoiceschanged = setVoice;
        }
        setVoice();
    }

    testAudio() {
        this.speak("Một, hai, ba. Hệ thống âm thanh hoạt động tốt.");
    }

    replayLastQuestion() {
        if (this.lastAiMessage) {
            this.speak(this.lastAiMessage);
        } else {
            this.toastr.warning("Chưa có câu hỏi nào để phát lại.");
        }
    }

    speak(text: string) {
        if (!text || !this.synth) return;
        this.stopSpeaking();

        // Show subtitle
        this.currentCaption = text;

        const utterance = new SpeechSynthesisUtterance(text);
        if (this.voiceSettings) utterance.voice = this.voiceSettings;
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        utterance.onstart = () => { this.aiSpeaking = true; };
        utterance.onend = () => {
            this.aiSpeaking = false;
            // Giữ subtitle AI thêm 5s sau khi nói xong để user kịp đọc
            setTimeout(() => {
                if (!this.aiSpeaking && this.currentCaption === text) this.currentCaption = '';
            }, 5000);
        };
        utterance.onerror = () => { this.aiSpeaking = false; };

        this.synth.speak(utterance);
    }

    stopSpeaking() {
        if (this.synth && this.synth.speaking) {
            this.synth.cancel();
        }
        this.aiSpeaking = false;
    }

    // --- Manual Confirmation Helpers ---
    cancelAutoSend() {
        if (this.sendTimer) {
            clearTimeout(this.sendTimer);
            this.sendTimer = null;
        }
        // Không đổi isConfirming để UI vẫn hiện input box cho user sửa
    }

    confirmManualSend() {
        this.cancelAutoSend();
        this.sendMessage();
    }

    // --- Voice Recognition (STT) ---


    startAnswer() {
        if (!this.recognition) return;
        if (this.isRecording) return; // Already recording

        this.stopSpeaking(); // Stop AI speaking
        this.recognition.start();
        this.currentCaption = 'Đang nghe bạn nói...';
    }

    stopAnswer() {
        if (!this.recognition) return;
        if (!this.isRecording) return; // Not recording

        this.recognition.stop();
        // The onend handler will automatically send the message
    }



    sendMessage() {
        console.log('📤 sendMessage called', {
            userInput: this.userInput,
            sessionId: this.sessionId,
            status: this.status
        });

        if (!this.userInput.trim()) {
            console.log('❌ Empty user input, aborting');
            return;
        }

        if (!this.sessionId) {
            console.log('❌ No session ID, aborting');
            return;
        }

        if (this.status === 'processing') {
            console.log('⚠️ Already processing, aborting');
            return;
        }

        // Stop timer just in case
        this.cancelAutoSend();
        this.isConfirming = false;

        const content = this.userInput;
        this.userInput = '';
        this.messages.push({ sender: 'user', content: content, timestamp: new Date().toISOString() });
        this.status = 'processing';

        this.stopSpeaking();
        this.currentCaption = 'AI đang suy nghĩ... (Thinking)';

        console.log('🚀 Sending message to backend:', content);

        this.interviewService.sendMessage(this.sessionId, content).subscribe({
            next: (res) => {
                console.log('✅ Response received:', res);
                if (res.success) {
                    const aiMsg = res.message;
                    this.messages.push({ sender: 'ai', content: aiMsg, timestamp: new Date().toISOString() });
                    this.lastAiMessage = aiMsg;
                    this.questionCount++; // Increment question count

                    this.status = 'ongoing';
                    console.log('✅ Status set to ongoing');
                    this.speak(aiMsg);

                    // AUTO-END AFTER 3 QUESTIONS
                    if (this.questionCount >= this.MAX_QUESTIONS) {
                        console.log(`🎯 Reached ${this.MAX_QUESTIONS} questions. Auto-ending interview...`);
                        // Wait for AI to finish speaking, then auto-end
                        setTimeout(() => {
                            this.autoEndInterview();
                        }, 5000); // 5 seconds delay to let AI finish speaking
                    }
                } else {
                    console.log('❌ Response success=false');
                    this.status = 'ongoing';
                }
            },
            error: (err) => {
                console.error('❌ Error sending message:', err);
                this.toastr.error('Lỗi kết nối AI');
                this.status = 'ongoing';
            }
        });
    }

    endInterview() {
        if (!this.sessionId) return;
        if (!confirm("Bạn muốn kết thúc phỏng vấn sớm?")) return;

        this.status = 'processing';
        this.stopSpeaking();
        this.interviewService.endInterview(this.sessionId).subscribe({
            next: (res) => {
                if (res.success) {
                    this.evaluationResult = res.data;
                    this.status = 'completed';
                    this.stopCamera();
                }
            },
            error: (err) => {
                this.toastr.error('Lỗi khi kết thúc phỏng vấn');
                this.status = 'ongoing';
            }
        });
    }

    autoEndInterview() {
        if (!this.sessionId) return;
        if (this.status === 'completed' || this.status === 'processing') return;

        console.log('🎬 Auto-ending interview...');
        this.status = 'processing';
        this.currentCaption = 'Đang đánh giá kết quả phỏng vấn...';
        this.stopSpeaking();

        this.interviewService.endInterview(this.sessionId).subscribe({
            next: (res) => {
                if (res.success) {
                    this.evaluationResult = res.data;
                    this.status = 'completed';
                    this.stopCamera();
                    this.toastr.success('Phỏng vấn hoàn tất!');
                }
            },
            error: (err) => {
                console.error('End interview error:', err);
                this.toastr.error('Lỗi khi kết thúc phỏng vấn');
                this.status = 'ongoing';
            }
        });
    }

    // Helpers
    getScoreColor(score: number): string {
        if (score >= 80) return '#00b14f';
        if (score >= 50) return '#ff9800';
        return '#e74c3c';
    }

    formatCaption(text: string): string {
        if (!text) return '';
        // 1. Remove meta labels if AI still outputs them despite prompt (e.g. **Lời chào**)
        let cleanText = text.replace(/\*\*(.*?)\*\*:/g, '$1:');

        // 2. Convert markdown bold **text** to <strong>text</strong>
        cleanText = cleanText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

        // 3. Convert newlines to <br>
        cleanText = cleanText.replace(/\n/g, '<br>');

        return cleanText;
    }
}
