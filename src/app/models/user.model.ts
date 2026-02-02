export enum Role {
  Admin = 0,
  User = 1
}

export interface User {
  id: number;
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
}