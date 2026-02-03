# 🏗️ DITI5 User Management System - Frontend Angular

> **Application de gestion d'utilisateurs full-stack avec Angular, ASP.NET Core et PostgreSQL**

[![Angular](https://img.shields.io/badge/Angular-21.1.1-red)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue)](https://www.typescriptlang.org/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-purple)](https://getbootstrap.com/)
[![ASP.NET Core](https://img.shields.io/badge/ASP.NET_Core-Backend-green)](https://docs.microsoft.com/en-us/aspnet/core/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue)](https://www.postgresql.org/)

## 📋 Table des Matières

- [Vue d'ensemble](#vue-densemble)
- [Architecture du Système](#architecture-du-système)
- [Technologies Utilisées](#technologies-utilisées)
- [Prérequis](#prérequis)
- [Installation & Configuration](#installation--configuration)
- [Structure du Projet](#structure-du-projet)
- [Fonctionnalités](#fonctionnalités)
<!-- - [Captures d'Écran](#captures-décran) -->
- [API Documentation](#api-documentation)
- [Développement](#développement)
<!-- - [Déploiement](#déploiement) -->
- [Contribuer](#contribuer)
- [Licence](#licence)

## 🌟 Vue d'ensemble

DITI5 User Management System est une **application full-stack moderne** qui démontre une architecture complète avec :

- **Frontend Angular** : Interface utilisateur moderne et responsive
- **API ASP.NET Core** : Backend robuste avec authentification et autorisation  
- **Base de données PostgreSQL** : Stockage persistant et sécurisé
- **Documentation Swagger** : API testable et documentée

Cette application permet la **gestion complète des utilisateurs** (CRUD) avec une interface intuitive et des fonctionnalités.

## 🏛️ Architecture du Système

```
┌─────────────────┐    HTTP/REST    ┌─────────────────┐    Entity Framework    ┌─────────────────┐
│                 │    Requests     │                 │      Core/LINQ         │                 │
│  Angular Frontend│◄──────────────►│ ASP.NET Core API│◄──────────────────────►│ PostgreSQL DB   │
│   (Port 4200)   │                 │   (Port 5126)   │                        │                 │
│                 │                 │                 │                        │                 │
└─────────────────┘                 └─────────────────┘                        └─────────────────┘
         │                                   │                                           │
         │                                   │                                           │
    ┌─────────┐                        ┌─────────┐                              ┌─────────────┐
    │Bootstrap│                        │ Swagger │                              │   Tables    │
    │   CSS   │                        │   UI    │                              │ - Users     │
    │Material │                        │         │                              │ - Roles     │
    │ Icons   │                        │         │                              │ - Logs      │
    └─────────┘                        └─────────┘                              └─────────────┘
```

### Flux de Données
1. **Frontend Angular** envoie des requêtes HTTP à l'API
2. **ASP.NET Core API** traite les requêtes et applique la logique métier
3. **Entity Framework Core** gère l'accès aux données
4. **PostgreSQL** stocke et récupère les données
5. Les réponses remontent la chaîne jusqu'au frontend

## 🚀 Technologies Utilisées

### Frontend (Ce Repository)
- **Angular 21.1.1** - Framework principal
- **TypeScript 5.9.2** - Langage de développement
- **Bootstrap 5.3** - Framework CSS
- **Bootstrap Icons** - Iconographie
- **Angular Reactive Forms** - Gestion des formulaires
- **RxJS** - Programmation réactive
- **OnPush Change Detection** - Optimisation des performances

### Backend (Repository Séparé)
- **ASP.NET Core 8.0** - Framework API
- **Entity Framework Core** - ORM
- **ASP.NET Core Identity** - Authentification/Autorisation
- **Swagger/OpenAPI** - Documentation API
- **PostgreSQL Provider** - Connecteur base de données
- **AutoMapper** - Mapping d'objets
- **FluentValidation** - Validation des modèles

### Base de Données
- **PostgreSQL 15+** - Base de données relationnelle
- **Migrations EF Core** - Gestion du schéma
- **Indexation optimisée** - Performances

### Outils de Développement
- **Angular CLI** - Scaffolding et build
- **Visual Studio Code** - IDE Frontend
- **Visual Studio 2026** - IDE Backend
- **Swagger** - Tests API
- **pgAdmin** - Administration PostgreSQL

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

### Environnement de Développement
- **Node.js** 18.x ou supérieur
- **npm** ou **yarn** comme gestionnaire de packages
- **Angular CLI** : `npm install -g @angular/cli`
- **Git** pour le contrôle de version

### Backend & Base de Données
- **.NET 8.0 SDK** 
- **PostgreSQL** 
- **Visual Studio 2026** 

### Services Externes
- Compte **GitHub** pour l'hébergement du code
- **Swagger UI** (inclus avec ASP.NET Core)

## ⚙️ Installation & Configuration

### 1. Clone du Repository Frontend

```bash
# Clone ce repository (Frontend Angular)
git clone https://github.com/ovvoso/diti5-angular-app.git
cd diti5-angular-app

# Installation des dépendances
npm install
```

### 2. Configuration Backend (Repository Séparé)

```bash
# Clone le repository backend
git clone https://github.com/ovvoso/Diti5AspNetCore.git
cd Diti5AspNetCore

# Restauration des packages NuGet
dotnet restore

# Configuration de la base de données dans appsettings.Development.json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=BdCahierTexteCore;Username=postgres;Password=votre-password"
  }
}

# Création/Migration de la base de données
dotnet ef database update
```

### 3. Configuration de l'Environnement

#### Frontend - `src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5126'  // URL de l'API ASP.NET Core
};
```

#### Backend - Ports et CORS
```csharp
// Program.cs - Configuration CORS
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:4200")  // Frontend Angular
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
```

### 4. Lancement de l'Application

#### Terminal 1 - Backend API
```bash
cd Diti5AspNetCore
dotnet run
# L'API sera disponible sur http://localhost:5126
# Swagger UI : http://localhost:5126/swagger
```

#### Terminal 2 - Frontend Angular
```bash
cd diti5-angular-app
ng serve
# L'application sera disponible sur http://localhost:4200
```

## 📁 Structure du Projet

### Frontend Angular
```
src/
├── app/
│   ├── components/              # Composants UI
│   │   ├── user-list/          # Liste des utilisateurs
│   │   ├── user-details/       # Détails d'un utilisateur
│   │   ├── user-create/        # Création d'utilisateur
│   │   └── user-edit/          # Modification d'utilisateur
│   ├── models/                 # Modèles TypeScript
│   │   ├── user.model.ts       # Modèle User
│   │   ├── create-user.model.ts # Modèle création
│   │   └── update-user.model.ts # Modèle mise à jour
│   ├── services/               # Services Angular
│   │   └── user.service.ts     # Service API utilisateur
│   ├── environments/           # Configuration environnements
│   └── styles/                 # Styles globaux
├── assets/                     # Ressources statiques
└── public/                     # Fichiers publics
```

### Backend ASP.NET Core
```
Diti5AspNetCore/
├── Controllers/              
├── Entities/                
├── Helpers/                 
├── Migrations/              
├── Models/                  
├── Services/                
└── Services/                 
```

## ✨ Fonctionnalités

### 🎯 Gestion des Utilisateurs (CRUD)
- ✅ **Affichage** : Liste paginée avec cartes modernes
- ✅ **Création** : Formulaire réactif avec validation
- ✅ **Consultation** : Vue détaillée des informations
- ✅ **Modification** : Édition en place des données
- ✅ **Suppression** : Suppression sécurisée avec confirmation

### 🛡️ Sécurité et Validation
- ✅ **Validation Frontend** : Formulaires réactifs Angular
- ✅ **Validation Backend** : FluentValidation ASP.NET
- ✅ **Gestion d'erreurs** : Messages utilisateur détaillés
- ✅ **Types sécurisés** : TypeScript strict
- ✅ **Sanitisation** : Protection XSS

### 🎨 Interface Utilisateur
- ✅ **Design Moderne** : Bootstrap 5 + composants personnalisés
- ✅ **Responsive** : Mobile-first design
- ✅ **Accessibilité** : WCAG 2.1 AA compliance
- ✅ **Performance** : OnPush change detection
- ✅ **UX Optimisée** : Loading states, feedbacks visuels

### 🔧 Fonctionnalités Techniques
- ✅ **API REST** : Endpoints complets CRUD
- ✅ **Documentation Swagger** : API testable
- ✅ **Gestion d'état** : Angular Signals
- ✅ **Intercepteurs HTTP** : Gestion centralisée des erreurs
- ✅ **Architecture modulaire** : Code maintenable et évolutif

<!-- ## 📸 Captures d'Écran

> **Note** : Ajoutez vos captures d'écran ici après avoir lancé l'application -->

<!-- ### 🖥️ Interface Frontend

#### 1. Dashboard Principal
![Dashboard](./screenshots/01-dashboard.png)
*Vue d'ensemble du système avec navigation principale*

#### 2. Liste des Utilisateurs
![Liste Utilisateurs](./screenshots/02-user-list.png)
*Affichage en grille avec cartes modernes et actions rapides*

#### 3. Création d'Utilisateur
![Création](./screenshots/03-user-create.png)
*Formulaire de création avec validation en temps réel*

#### 4. Détails d'Utilisateur
![Détails](./screenshots/04-user-details.png)
*Vue complète des informations utilisateur*

#### 5. Modification d'Utilisateur
![Modification](./screenshots/05-user-edit.png)
*Interface d'édition avec sauvegarde optimiste*

### ⚙️ Backend et API

#### 6. Swagger Documentation
![Swagger](./screenshots/06-swagger-ui.png)
*Documentation interactive de l'API avec tests intégrés*

#### 7. Endpoints API
![API Endpoints](./screenshots/07-api-endpoints.png)
*Liste complète des endpoints disponibles*

#### 8. Modèles de Données
![Modèles](./screenshots/08-data-models.png)
*Schémas des modèles utilisés par l'API*

### 🗄️ Base de Données

#### 9. Structure PostgreSQL
![Base de données](./screenshots/09-database-schema.png)
*Schéma de la base de données avec relations*

#### 10. Données d'Exemple
![Données](./screenshots/10-sample-data.png)
*Exemples de données stockées en base*

### 🔗 Communication API

#### 11. Requêtes HTTP
![Requêtes](./screenshots/11-http-requests.png)
*Exemples de requêtes entre Frontend et Backend*

#### 12. Gestion d'Erreurs
![Erreurs](./screenshots/12-error-handling.png)
*Affichage des erreurs côté utilisateur* -->

## 📚 API Documentation

### Base URL
```
http://localhost:5126/api
```

### Endpoints Principaux

#### Utilisateurs
```http
GET    /Users              # Liste tous les utilisateurs
GET    /Users/{id}         # Récupère un utilisateur par ID
POST   /Users              # Crée un nouvel utilisateur
PUT    /Users/{id}         # Met à jour un utilisateur
DELETE /Users/{id}         # Supprime un utilisateur
```

### Modèles de Données

#### User Response
```json
{
  "id": 1,
  "title": "Mr",
  "firstName": "Jean",
  "lastName": "Dupont",
  "email": "jean.dupont@example.com",
  "role": 0
}
```

#### Create User Request
```json
{
  "title": "Mr",
  "firstName": "Jean",
  "lastName": "Dupont",
  "email": "jean.dupont@example.com",
  "role": 0,
  "password": "*******",
  "confirmPassword": "*******"
}
```

## 🤝 Contribuer

### Processus de Contribution

1. **Fork** le projet
2. **Créez** une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. **Commitez** vos changements (`git commit -m 'Add: Amazing feature'`)
4. **Poussez** vers la branche (`git push origin feature/AmazingFeature`)
5. **Ouvrez** une Pull Request

### Convention des Commits

```bash
# Types de commits
feat:     # Nouvelle fonctionnalité
fix:      # Correction de bug
docs:     # Documentation
style:    # Formatage, points-virgules manquants, etc.
refactor: # Refactoring du code
test:     # Ajout de tests
chore:    # Maintenance

# Exemples
git commit -m "feat: add user creation form with validation"
git commit -m "fix: resolve user deletion confirmation dialog"
git commit -m "docs: update API documentation"
```

## 📝 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 👨‍💻 Auteur

**[Thierno Maadjou Sow]** - Développeur Full-Stack
- GitHub: [@ovvoso](https://github.com/ovvoso)
<!-- - LinkedIn: [Votre Profil](https://linkedin.com/in/votre-profil) -->
- Email: thiernomaadjous@gmail.com

## 🙏 Remerciements

- **Angular Team** pour le framework exceptionnel
- **Microsoft** pour ASP.NET Core
- **PostgreSQL Global Development Group** pour la base de données
- **Bootstrap Team** pour le framework CSS
- **Communauté Open Source** pour les inspirations et contributions

---

<div align="center">

**⭐ Si ce projet vous aide, n'hésitez pas à lui donner une étoile sur GitHub ! ⭐**

*Fait avec ❤️ et beaucoup de ☕*

</div>
