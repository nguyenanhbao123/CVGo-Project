export interface User {
  user_id: string;
  email: string;
  role: 'student' | 'company' | 'admin';
  full_name?: string; // Optional
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    access_token: string;
    refresh_token: string;
    user: User;
  };
}