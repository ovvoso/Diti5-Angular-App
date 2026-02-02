import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User, Role } from '../../models/user.model';

@Component({
  standalone: false,
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  loading = false;
  error = '';
  Role = Role; // Pour utiliser l'enum dans le template

  constructor(
    private userService: UserService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = '';
    
    console.log('🔄 Chargement des utilisateurs depuis:', this.userService);
    
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        console.log('✅ Données reçues:', data);
        setTimeout(() => {
          this.users = data;
          this.loading = false;
          this.cdr.detectChanges();
          console.log('🔄 Interface mise à jour, loading:', this.loading);
        }, 0);
      },
      error: (err) => {
        console.error('❌ Erreur HTTP:', err);
        setTimeout(() => {
          this.error = `Erreur lors du chargement des utilisateurs: ${err.message || err.error || 'Erreur inconnue'}`;
          this.loading = false;
          this.cdr.detectChanges();
        }, 0);
      }
    });
  }

  viewUser(id: number): void {
    this.router.navigate(['/users', id]);
  }

  editUser(id: number): void {
    this.router.navigate(['/users/edit', id]);
  }

  deleteUser(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.loadUsers(); // Recharger la liste
          alert('Utilisateur supprimé avec succès');
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression';
          console.error(err);
        }
      });
    }
  }

  getRoleName(role: Role): string {
    return role === Role.Admin ? 'Admin' : 'User';
  }
}