import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface InterviewMessage {
    sender: 'user' | 'ai';
    content: string;
    timestamp?: string;
}

export interface InterviewSession {
    session_id: string;
    status: string;
    messages: InterviewMessage[];
    evaluation?: any;
}

@Injectable({
    providedIn: 'root'
})
export class InterviewService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/interview`;

    startInterview(applicationId: string): Observable<any> {
        return this.http.post(`${this.apiUrl}/start`, { application_id: applicationId });
    }

    startDirectInterview(jobId: string): Observable<any> {
        return this.http.post(`${this.apiUrl}/start`, { job_id: jobId });
    }

    sendMessage(sessionId: string, message: string): Observable<any> {
        return this.http.post(`${this.apiUrl}/chat`, { session_id: sessionId, message });
    }

    endInterview(sessionId: string): Observable<any> {
        return this.http.post(`${this.apiUrl}/end`, { session_id: sessionId });
    }

    getHistory(sessionId: string): Observable<any> {
        return this.http.get(`${this.apiUrl}/history/${sessionId}`);
    }

    getMyHistory(): Observable<any> {
        return this.http.get(`${this.apiUrl}/my-history`);
    }
}
