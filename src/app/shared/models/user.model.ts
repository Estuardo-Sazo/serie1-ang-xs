export interface User {
  uuid: string;
  name: string;
  username: string;
  role: string;
}

export interface AuthResponse {
  access_token: string;
  expires_in: number;
  user: User;
}
