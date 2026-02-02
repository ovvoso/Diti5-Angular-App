import { Role } from './user.model';

export interface CreateUserRequest {
  Title: string;              // ✅ REQUIS - Min 1 caractère, Max 20
  FirstName: string;          // ✅ REQUIS - Min 1 caractère, Max 100
  LastName: string;           // ✅ REQUIS - Min 1 caractère, Max 100
  Email: string;              // ✅ REQUIS - Format email valide, Max 255, Unique
  Role: Role;                 // ✅ REQUIS - 0 (Admin) ou 1 (User)
  Password: string;           // ✅ REQUIS - Minimum 6 caractères
  ConfirmPassword: string;    // ✅ REQUIS - Doit correspondre à Password
}

// Alias pour compatibilité
export interface CreateUser extends CreateUserRequest {}