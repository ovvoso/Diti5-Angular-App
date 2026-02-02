import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { CreateUser } from '../../models/create-user.model';
import { Role } from '../../models/user.model';

@Component({
  standalone: false,
  selector: 'app-user-create',
  templateUrl: './user-create.component.html',
  styleUrls: ['./user-create.component.css']
})
export class UserCreateComponent implements OnInit {
  userForm!: FormGroup;
  submitted = false;
  error = '';
  roles = [
    { value: Role.Admin, label: 'Admin' },
    { value: Role.User, label: 'User' }
  ];

  constructor(
    private formBuilder: FormBuilder,
    private userService: UserService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.userForm = this.formBuilder.group({
      title: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      role: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  get f() { return this.userForm.controls; }

  onSubmit(): void {
    this.submitted = true;
    this.error = '';

    console.log('📝 Formulaire:', this.userForm.value);
    console.log('✅ Valide?', this.userForm.valid);
    console.log('❌ Erreurs?', this.userForm.errors);

    if (this.userForm.invalid) {
      console.log('❌ Formulaire invalide, arrêt');
      return;
    }

    // ✅ Mapper avec des majuscules pour correspondre à l'API C#
    const newUser: CreateUser = {
      Title: this.userForm.value.title,
      FirstName: this.userForm.value.firstName,
      LastName: this.userForm.value.lastName,
      Role: parseInt(this.userForm.value.role) as Role, // Conversion en enum Role
      Email: this.userForm.value.email,
      Password: this.userForm.value.password,
      ConfirmPassword: this.userForm.value.confirmPassword
    };

    console.log('📤 Données envoyées à l\'API:', newUser);
    console.log('📋 Structure complète:', JSON.stringify(newUser, null, 2));
    console.log('🔍 Type de Role:', typeof newUser.Role, 'Valeur:', newUser.Role);
    console.log('🌐 URL API:', this.userService.getApiUrl());

    this.userService.createUser(newUser).subscribe({
      next: (response) => {
        console.log('✅ Réponse serveur:', response);
        setTimeout(() => {
          alert('Utilisateur créé avec succès');
          this.router.navigate(['/users']);
        }, 0);
      },
      error: (err) => {
        console.error('💥 Erreur complète:', err);
        console.error('📋 Erreur status:', err.status);
        console.error('📋 Erreur statusText:', err.statusText);
        console.error('📋 Erreur message:', err.message);
        console.error('📋 Erreur body:', err.error);
        console.error('📋 Erreur détaillée:', JSON.stringify(err.error, null, 2));
        
        let errorMessage = 'Erreur lors de la création';
        
        // Extraire le message d'erreur détaillé de l'API
        if (err.error) {
          if (typeof err.error === 'string') {
            errorMessage = err.error;
          } else if (err.error.message) {
            errorMessage = err.error.message;
          } else if (err.error.title) {
            errorMessage = err.error.title;
          } else if (err.error.errors) {
            // Validation errors de ASP.NET Core
            const validationErrors = Object.keys(err.error.errors)
              .map(key => `${key}: ${err.error.errors[key].join(', ')}`)
              .join('; ');
            errorMessage = `Erreurs de validation: ${validationErrors}`;
          } else {
            // Fallback avec status et statusText
            errorMessage = `Erreur ${err.status}: ${err.statusText || 'Requête invalide'}`;
          }
        }
        
        setTimeout(() => {
          this.error = errorMessage;
          this.cdr.detectChanges();
        }, 0);
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/users']);
  }

  passwordMatchValidator(form: AbstractControl): { [key: string]: boolean } | null {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }
}