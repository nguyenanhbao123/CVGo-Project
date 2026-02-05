import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AdminService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/admin`;

    constructor() { }

    getDashboardStats(): Observable<any> {
        return this.http.get(`${this.apiUrl}/dashboard-stats`);
    }

    getUsers(): Observable<any> {
        return this.http.get(`${this.apiUrl}/users`);
    }

    deleteUser(userId: string): Observable<any> {
        return this.http.delete(`${this.apiUrl}/users/${userId}`);
    }
}
