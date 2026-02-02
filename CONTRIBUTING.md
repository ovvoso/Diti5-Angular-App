# 🤝 Guide de Contribution

Merci de votre intérêt pour contribuer au projet DITI5 User Management System !

## 📋 Table des Matières
- [Code de Conduite](#code-de-conduite)
- [Comment Contribuer](#comment-contribuer)
- [Rapport de Bugs](#rapport-de-bugs)
- [Proposer des Fonctionnalités](#proposer-des-fonctionnalités)
- [Développement Local](#développement-local)
- [Convention de Code](#convention-de-code)
- [Tests](#tests)

## 📜 Code de Conduite

En participant à ce projet, vous acceptez de respecter notre [Code de Conduite](CODE_OF_CONDUCT.md).

## 🛠️ Comment Contribuer

### 1. Fork et Clone
```bash
# Fork le repository sur GitHub
# Puis clone votre fork
git clone https://github.com/votre-username/diti5-angular-app.git
cd diti5-angular-app
```

### 2. Installation
```bash
# Installation des dépendances
npm install

# Démarrage du serveur de développement
ng serve
```

### 3. Création d'une Branche
```bash
# Créer une nouvelle branche pour votre fonctionnalité
git checkout -b feature/nom-de-votre-fonctionnalite
# ou
git checkout -b fix/description-du-bug
```

### 4. Développement
- Suivez les [conventions de code](#convention-de-code)
- Ajoutez des tests si nécessaire
- Testez vos modifications

### 5. Commit et Push
```bash
# Commit avec un message descriptif
git commit -m "feat: ajouter validation email en temps réel"

# Push vers votre fork
git push origin feature/nom-de-votre-fonctionnalite
```

### 6. Pull Request
- Ouvrez une Pull Request depuis votre fork
- Décrivez clairement vos modifications
- Liez les issues pertinentes

## 🐛 Rapport de Bugs

### Avant de Rapporter
- Vérifiez que le bug n'a pas déjà été rapporté
- Assurez-vous d'utiliser la dernière version
- Testez sur différents navigateurs si applicable

### Template de Rapport
```markdown
## Description du Bug
Description claire et concise du problème.

## Étapes pour Reproduire
1. Allez sur '...'
2. Cliquez sur '...'
3. Scrollez vers '...'
4. Voir l'erreur

## Comportement Attendu
Ce qui devrait normalement se passer.

## Captures d'Écran
Ajoutez des captures d'écran si applicable.

## Environnement
- OS: [ex: Windows 11]
- Navigateur: [ex: Chrome 91.0]
- Version Angular: [ex: 21.1.1]
```

## ✨ Proposer des Fonctionnalités

### Template de Proposition
```markdown
## Résumé de la Fonctionnalité
Description claire de la fonctionnalité proposée.

## Motivation
Pourquoi cette fonctionnalité est-elle utile ?

## Solution Proposée
Comment cette fonctionnalité devrait-elle fonctionner ?

## Alternatives Considérées
Autres approches envisagées.

## Informations Supplémentaires
Contexte additionnel, maquettes, etc.
```

## 💻 Développement Local

### Structure du Projet
```
src/
├── app/
│   ├── components/     # Composants réutilisables
│   ├── services/       # Services Angular
│   ├── models/         # Modèles TypeScript
│   └── pages/          # Pages/Vues principales
```

### Commandes Utiles
```bash
# Tests unitaires
ng test

# Linting
ng lint

# Formatage du code
npm run format

# Build de production
ng build --prod
```

## 📝 Convention de Code

### TypeScript/Angular
- Utilisez **PascalCase** pour les classes et interfaces
- Utilisez **camelCase** pour les variables et méthodes
- Utilisez **kebab-case** pour les noms de fichiers
- Préfixez les interfaces avec `I` si nécessaire

### Nommage des Composants
```typescript
// ✅ Bon
export class UserListComponent { }

// ❌ Éviter
export class userlist { }
```

### HTML/CSS
- Utilisez **kebab-case** pour les attributs
- Indentation de 2 espaces
- Classes CSS descriptives

### Commits
Utilisez la convention [Conventional Commits](https://www.conventionalcommits.org/) :

```
type(scope): description

Types:
- feat: Nouvelle fonctionnalité
- fix: Correction de bug
- docs: Documentation
- style: Formatage
- refactor: Refactoring
- test: Tests
- chore: Maintenance

Exemples:
feat(user): ajouter formulaire de création
fix(auth): corriger validation password
docs(readme): mettre à jour installation
```

## 🧪 Tests

### Tests Unitaires
```bash
# Lancer tous les tests
ng test

# Tests avec coverage
ng test --code-coverage

# Tests en mode watch
ng test --watch
```

### Standards de Test
- Couvrez les nouvelles fonctionnalités avec des tests
- Minimum 80% de couverture de code
- Testez les cas limites et d'erreur

### Exemple de Test
```typescript
describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserService]
    });
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should fetch users', () => {
    // Test implementation
  });
});
```

## 📋 Checklist de Pull Request

Avant de soumettre votre PR, assurez-vous que :

- [ ] Le code compile sans erreurs
- [ ] Tous les tests passent
- [ ] Le code est formaté correctement
- [ ] La documentation est mise à jour si nécessaire
- [ ] Les nouvelles fonctionnalités ont des tests
- [ ] Les messages de commit suivent les conventions
- [ ] La description de PR est claire et complète

## 🚀 Processus de Review

### Timeline
- **Première review** : 2-3 jours ouvrés
- **Reviews suivantes** : 1-2 jours ouvrés
- **Merge** : Après approbation des mainteneurs

### Critères d'Approbation
- Code fonctionnel et testé
- Respect des conventions
- Impact positif sur le projet
- Documentation adéquate

## 📞 Besoin d'Aide ?

- **Issues** : Posez vos questions dans les issues GitHub
- **Discussions** : Utilisez les GitHub Discussions
- **Email** : Contactez les mainteneurs

## 🏷️ Labels des Issues

- `bug` : Problème confirmé
- `enhancement` : Nouvelle fonctionnalité
- `documentation` : Amélioration de la documentation
- `good first issue` : Bon pour les débutants
- `help wanted` : Aide recherchée
- `priority: high` : Priorité élevée

---

Merci de contribuer à DITI5 User Management System ! 🎉