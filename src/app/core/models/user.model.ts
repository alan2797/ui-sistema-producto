export interface UserModel {
  id: string;
  correo: string;
}

export interface LoginModel {
  user: string;
  password: string;
}

export interface ResponseLoginModel {
  id?: number;
  rol?: string;
  user?: string;
  status?: string;
  createAt?: string;
  accessToken?: string;
}
