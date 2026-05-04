export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: ApiUser;
}

export interface ApiRole {
  _id: string;
  roleName: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiUser {
  _id?: string;
  id?: string;
  username: string;
  email: string;
  role: ApiRole;
  createdAt?: string;
  updatedAt?: string;
}
