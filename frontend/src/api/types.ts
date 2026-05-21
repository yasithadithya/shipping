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

export interface ApiVesselType {
  _id: string;
  group: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiSurveyType {
  _id: string;
  code: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiAreaOfOperation {
  _id: string;
  AreaCategory: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiRequestDocument {
  _id: string;
  name: string;
  key: string;
  url?: string;
  contentType?: string;
  size?: number;
  uploadedAt?: string;
}

export interface ApiRequest {
  _id: string;
  requestNumber: string;
  uqmsNumber?: string;
  imoNumber?: string;
  vesselName: string;
  companyName: string;
  contactPersonName: string;
  contactPersonNumber: string;
  registerdAddress?: string;
  invoicingAddress: string;
  companyEmail: string;
  sector: 'marine' | 'industrial';
  vesselType: ApiVesselType | string;
  areaOfOperation: ApiAreaOfOperation | string;
  surveyTypes: Array<ApiSurveyType | string>;
  documents?: ApiRequestDocument[];
  status: 'active' | 'print' | 'reject';
  createdAt?: string;
  updatedAt?: string;
}
