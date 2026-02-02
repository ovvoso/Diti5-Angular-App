import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User, Role } from '../../models/user.model';

@Component({
  standalone: false,
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css']
})
export class UserDetailsComponent implements OnInit {
  user!: User;
  loading = true;
  error = '';
  Role = Role;

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.loadUser(id);
  }

  loadUser(id: number): void {
    this.userService.getUserById(id).subscribe({
      next: (data) => {
        setTimeout(() => {
          this.user = data;
          this.loading = false;
          this.cdr.detectChanges();
        }, 0);
      },
      error: (err) => {
        setTimeout(() => {
          this.error = 'Utilisateur introuvable';
          this.loading = false;
          this.cdr.detectChanges();
        }, 0);
        console.error(err);
      }
    });
  }

  getRoleName(role: Role): string {
    return role === Role.Admin ? 'Admin' : 'User';
  }

  editUser(): void {
    this.router.navigate(['/users/edit', this.user.id]);
  }

  deleteUser(): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.userService.deleteUser(this.user.id).subscribe({
        next: () => {
          setTimeout(() => {
            alert('Utilisateur supprimé avec succès');
            this.router.navigate(['/users']);
          }, 0);
        },
        error: (err) => {
          setTimeout(() => {
            this.error = 'Erreur lors de la suppression';
            this.cdr.detectChanges();
          }, 0);
          console.error(err);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }
}