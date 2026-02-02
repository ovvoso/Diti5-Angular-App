import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { User, Role } from '../models/user.model';
import { CreateUser } from '../models/create-user.model';
import { UpdateUser } from '../models/update-user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.apiUrl}/Users`;

  constructor(private http: HttpClient) { }

  // GET - Récupérer tous les utilisateurs
  getAllUsers(): Observable<User[]> {
    console.log('🚀 Requête vers:', this.apiUrl);
    return this.http.get<User[]>(this.apiUrl)
      .pipe(
        timeout(10000), // 10 secondes de timeout
        catchError(this.handleError)
      );
  }

  // GET - Récupérer un utilisateur par ID
  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // POST - Créer un utilisateur
  createUser(user: CreateUser): Observable<any> {
    console.log('🔄 Données envoyées à l\'API:', user);
    console.log('🌐 URL complète:', this.apiUrl);
    
    return this.http.post(this.apiUrl, user)
      .pipe(catchError(this.handleError));
  }

  // Méthode pour obtenir l'URL de l'API (pour debug)
  getApiUrl(): string {
    return this.apiUrl;
  }

  // PUT - Mettre à jour un utilisateur
  updateUser(id: number, user: UpdateUser): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, user)
      .pipe(catchError(this.handleError));
  }

  // DELETE - Supprimer un utilisateur
  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Gestion des erreurs
  private handleError(error: HttpErrorResponse) {
    console.error('🚨 Erreur HTTP dans handleError:', error);
    console.error('📊 Status:', error.status);
    console.error('📋 Status text:', error.statusText);
    console.error('💬 Error body:', error.error);
    console.error('🔍 Error message:', error.message);
    
    // Retourner l'erreur originale sans transformation pour préserver tous les détails
    return throwError(() => error);
  }
}