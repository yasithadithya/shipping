export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: ApiUser;
}

export interface ApiModule {
  _id: string;
  name: string;
  description?: string;
  parentId?: string | ApiModule;
  createdAt: string;
  updatedAt: string;
}

export interface ApiRolePermission {
  module: ApiModule | string;
  actions: string[];
}

export interface ApiRole {
  _id: string;
  roleName: string;
  permissions: ApiRolePermission[];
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
