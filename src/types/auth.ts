/**
 * inja serfan sakhar req,res tvafoghi 
 * ro tarif krdam
 */

// token ro kolan hazf kardam to in version

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
}

export interface LoginRequest {
  identifier: string; // username or email
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
}
