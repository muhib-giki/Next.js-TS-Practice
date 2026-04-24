export type UserRole = "user" | "admin";
export type Gender = "male" | "female";

export interface PublicUser {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  gender: Gender;
  role: UserRole;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  accessToken: string;
  user: PublicUser;
}

export interface RegisterDTO {
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  gender: Gender;
  password: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}