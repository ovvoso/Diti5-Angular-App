import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { UpdateUser } from '../../models/update-user.model';

@Component({
  standalone: false,
  selector: 'app-user-edit',
  templateUrl: './user-edit.component.html',
  styleUrls: ['./user-edit.component.css']
})
export class UserEditComponent implements OnInit {
  userForm!: FormGroup;
  userId!: number;
  submitted = false;
  error = '';
  loading = true;

  constructor(
    private formBuilder: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.params['id']);
    
    this.userForm = this.formBuilder.group({
      title: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });

    this.loadUser();
  }

  loadUser(): void {
    this.userService.getUserById(this.userId).subscribe({
      next: (user) => {
        setTimeout(() => {
          this.userForm.patchValue({
            title: user.title,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email
          });
          this.loading = false;
          this.cdr.detectChanges();
        }, 0);
      },
      error: (err) => {
        setTimeout(() => {
          this.error = 'Erreur lors du chargement de l\'utilisateur';
          this.loading = false;
          this.cdr.detectChanges();
        }, 0);
        console.error(err);
      }
    });
  }

  get f() { return this.userForm.controls; }

  onSubmit(): void {
    this.submitted = true;
    this.error = '';

    if (this.userForm.invalid) {
      return;
    }

    const updatedUser: UpdateUser = this.userForm.value;

    this.userService.updateUser(this.userId, updatedUser).subscribe({
      next: () => {
        setTimeout(() => {
          alert('Utilisateur modifié avec succès');
          this.router.navigate(['/users']);
        }, 0);
      },
      error: (err) => {
        setTimeout(() => {
          this.error = 'Erreur lors de la modification';
          this.cdr.detectChanges();
        }, 0);
        console.error(err);
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/users']);
  }
}