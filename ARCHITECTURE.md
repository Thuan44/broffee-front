# Architecture Frontend - Broffee

## Vue d'ensemble

Application React Mobile First avec Zustand pour la gestion d'état et shadcn-ui pour les composants UI.

## Stack Technique

- **React 19** avec TypeScript
- **Vite** comme build tool
- **Zustand** pour la gestion d'état globale
- **shadcn-ui** pour les composants UI
- **Tailwind CSS** pour le styling (Mobile First)
- **React Router** pour la navigation
- **React Hook Form** pour les formulaires
- **Zod** pour la validation

## Arborescence du Projet

```
broffee-front/
├── public/
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   └── vite.svg
├── src/
│   ├── app/
│   │   ├── App.tsx                    # Composant racine avec Router
│   │   └── providers.tsx              # Providers (Theme, etc.)
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx          # Page de connexion
│   │   │   └── RegisterPage.tsx       # Page d'inscription
│   │   ├── dashboard/
│   │   │   └── DashboardPage.tsx      # Tableau de bord principal
│   │   ├── coffees/
│   │   │   ├── AddCoffePage.tsx       # Ajout d'un café
│   │   │   ├── CoffeeListingPage.tsx    # Liste des cafés
│   │   │   └── CoffeeDetailPage.tsx     # Détails d'un café
│   │   ├── gallery/
│   │   │   └── GalleryPage.tsx         # Galerie de photos
│   │   └── settings/
│   │       └── SettingsPage.tsx       # Paramètres utilisateur
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx              # En-tête de l'application
│   │   │   ├── Footer.tsx              # Pied-de-page de l'application
│   │   │   ├── Layout.tsx              # Layout principal avec Header
│   │   │   └── ProtectedRoute.tsx      # Route protégée (auth)
│   │   ├── cafe/
│   │   │   ├── CoffeeCard.tsx            # Carte de présentation d'un café
│   │   │   └── CafeFilters.tsx         # Filtres pour la liste des cafés
│   │   ├── photo/
│   │   │   ├── PhotoGrid.tsx           # Grille de photos
│   │   │   ├── PhotoCard.tsx           # Carte individuelle de photo
│   │   │   └── PhotoUpload.tsx         # Composant d'upload de photo
│   │   ├── rating/
│   │   │   └── RatingStars.tsx         # Composant d'évaluation par étoiles
│   │   ├── chat/
│   │   │   └── ChatSummary.tsx         # Résumé de conversation/chat
│   │   ├── ui/                         # Composants shadcn-ui
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── sheet.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   └── ...
│   │   └── common/
│   │       ├── LoadingSpinner.tsx      # Spinner de chargement
│   │       └── ErrorBoundary.tsx       # Gestion des erreurs
│   ├── stores/
│   │   ├── authStore.ts                 # Store Zustand pour l'authentification
│   │   ├── cafesStore.ts                # Store Zustand pour les cafés
│   │   ├── photosStore.ts               # Store Zustand pour les photos
│   │   ├── statsStore.ts                # Store Zustand pour les statistiques
│   │   ├── uiStore.ts                   # Store Zustand pour l'UI (modals, theme, etc.)
│   │   └── index.ts                     # Export centralisé des stores
│   ├── services/
│   │   ├── api/
│   │   │   ├── client.ts               # Client HTTP configuré (fetch)
│   │   │   ├── auth.service.ts         # Service API pour l'authentification
│   │   │   ├── cafes.service.ts        # Service API pour les cafés
│   │   │   ├── photos.service.ts       # Service API pour les photos
│   │   │   ├── stats.service.ts        # Service API pour les statistiques
│   │   │   ├── users.service.ts        # Service API pour les utilisateurs
│   │   │   └── index.ts                # Export centralisé des services
│   │   └── mapping/
│   │       └── openapi-mapper.ts       # Mapping des types OpenAPI vers types frontend
│   ├── hooks/
│   │   ├── useAuth.ts                  # Hook personnalisé pour l'auth
│   │   ├── useCafes.ts                 # Hook personnalisé pour les cafés
│   │   └── usePhotos.ts                # Hook personnalisé pour les photos
│   ├── types/
│   │   ├── api/
│   │   │   ├── auth.types.ts           # Types pour l'authentification
│   │   │   ├── cafe.types.ts           # Types pour les cafés
│   │   │   ├── photo.types.ts          # Types pour les photos
│   │   │   ├── stats.types.ts          # Types pour les statistiques
│   │   │   └── user.types.ts           # Types pour les utilisateurs
│   │   ├── store/
│   │   │   └── store.types.ts          # Types pour les stores Zustand
│   │   └── common.types.ts             # Types communs
│   ├── utils/
│   │   ├── constants.ts                # Constantes de l'application
│   │   ├── helpers.ts                  # Fonctions utilitaires
│   │   ├── formatters.ts               # Formatage de données (dates, prix, etc.)
│   │   └── validators.ts               # Validateurs Zod
│   ├── config/
│   │   ├── routes.tsx                  # Configuration des routes
│   │   └── env.ts                      # Variables d'environnement
│   ├── lib/
│   │   └── utils.ts                    # Utilitaires shadcn-ui (cn function)
│   ├── assets/
│   │   ├── images/
│   │   ├── fonts/
│   │   └── icons/
│   ├── styles/
│   │   ├── globals.css                 # Styles globaux
│   │   └── variables.css               # Variables CSS
│   ├── main.tsx                        # Point d'entrée
│   └── vite-env.d.ts                   # Types Vite
├── .cursor/
├── .vscode/
├── docs/
│   └── openapi.yaml                    # Spécification OpenAPI (référence)
├── .env.example
├── .env.local
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.ts
├── components.json                      # Configuration shadcn-ui
└── README.md
```

## Pages

### 1. LoginPage (`/connexion`)

- **Route**: `/connexionn`
- **Props**: Aucune
- **Description**: Page de connexion avec formulaire username/password
- **Composants utilisés**:
  - `Header` (sans navigation)
  - Formulaire de connexion (shadcn-ui)
  - Lien vers RegisterPage

### 2. RegisterPage (`/inscription`)

- **Route**: `/inscription`
- **Props**: Aucune
- **Description**: Page d'inscription avec formulaire complet
- **Composants utilisés**:
  - `Header` (sans navigation)
  - Formulaire d'inscription (shadcn-ui)
  - Lien vers LoginPage

### 3. DashboardPage (`/`)

- **Route**: `/`
- **Props**: Aucune
- **Description**: Tableau de bord principal avec statistiques et aperçu
- **Composants utilisés**:
  - `Layout` (avec Header)
  - `ChatSummary`
  - Statistiques (cards)
  - Liste récente de cafés

### 4. CoffeeListingPage (`/cafes`)

- **Route**: `/cafes`
- **Props**: Aucune (query params: `?search=...&filter=...`)
- **Description**: Liste paginée/infinie des cafés avec filtres
- **Composants utilisés**:
  - `Layout`
  - `CafeFilters`
  - `CoffeeCard` (liste)
  - `LoadingSpinner` / `EmptyState`

### 5. CoffeeDetailPage (`/cafes/:id`)

- **Route**: `/cafes/:id`
- **Props**: Route params: `{ id: string }`
- **Description**: Page détaillée d'un café avec photos, évaluations, infos
- **Composants utilisés**:
  - `Layout`
  - `CoffeeCard` (détaillé)
  - `PhotoGrid`
  - `RatingStars`
  - `ChatSummary` (si applicable)

### 6. GalleryPage (`/gallery`)

- **Route**: `/gallery`
- **Props**: Aucune (query params: `?cafeId=...`)
- **Description**: Galerie de photos avec filtres par café
- **Composants utilisés**:
  - `Layout`
  - `PhotoGrid`
  - Filtres par café
  - `PhotoUpload` (si authentifié)

### 7. SettingsPage (`/settings`)

- **Route**: `/settings`
- **Props**: Aucune
- **Description**: Paramètres utilisateur (profil, préférences, etc.)
- **Composants utilisés**:
  - `Layout`
  - Formulaires de paramètres
  - Section de compte

## Composants Réutilisables

### Layout Components

#### Header

- **Fichier**: `src/components/layout/Header.tsx`
- **Props**: `{ title?: string; showBack?: boolean; actions?: React.ReactNode }`
- **Description**: En-tête responsive avec titre, bouton retour optionnel, actions

#### Layout

- **Fichier**: `src/components/layout/Layout.tsx`
- **Props**: `{ children: React.ReactNode; headerProps?: HeaderProps }`
- **Description**: Layout principal qui englobe Header et contenu

### Coffee Components

#### CoffeeCard

- **Fichier**: `src/components/cafe/CoffeeCard.tsx`
- **Props**: `{ cafe: Cafe; variant?: 'default' | 'detailed'; onClick?: () => void }`
- **Description**: Carte de présentation d'un café avec image, nom, adresse, rating

### Photo Components

#### PhotoGrid

- **Fichier**: `src/components/photo/PhotoGrid.tsx`
- **Props**: `{ photos: Photo[]; columns?: number; onPhotoClick?: (photo: Photo) => void }`
- **Description**: Grille responsive de photos avec lazy loading

### Rating Components

#### RatingStars

- **Fichier**: `src/components/rating/RatingStars.tsx`
- **Props**: `{ rating: number; maxRating?: number; interactive?: boolean; onRatingChange?: (rating: number) => void; size?: 'sm' | 'md' | 'lg' }`
- **Description**: Affichage/interaction avec étoiles de notation

### Chat Components

#### ChatSummary

- **Fichier**: `src/components/chat/ChatSummary.tsx`
- **Props**: `{ summary: ChatSummaryData; compact?: boolean }`
- **Description**: Résumé de conversation avec aperçu et actions

## Stores Zustand

### authStore

- **Fichier**: `src/stores/authStore.ts`
- **État**:
  - `user: User | null`
  - `token: string | null`
  - `isAuthenticated: boolean`
  - `isLoading: boolean`
- **Actions**:
  - `login(email: string, password: string): Promise<void>`
  - `register(data: RegisterData): Promise<void>`
  - `logout(): void`
  - `refreshToken(): Promise<void>`
  - `updateUser(user: Partial<User>): void`

### cafesStore

- **Fichier**: `src/stores/cafesStore.ts`
- **État**:
  - `cafes: Cafe[]`
  - `currentCafe: Cafe | null`
  - `filters: CafeFilters`
  - `pagination: PaginationState`
  - `isLoading: boolean`
  - `error: string | null`
- **Actions**:
  - `fetchCafes(filters?: CafeFilters): Promise<void>`
  - `fetchCafeById(id: string): Promise<void>`
  - `setFilters(filters: CafeFilters): void`
  - `resetFilters(): void`
  - `clearCafes(): void`

### photosStore

- **Fichier**: `src/stores/photosStore.ts`
- **État**:
  - `photos: Photo[]`
  - `selectedPhoto: Photo | null`
  - `filters: PhotoFilters`
  - `isLoading: boolean`
  - `error: string | null`
- **Actions**:
  - `fetchPhotos(filters?: PhotoFilters): Promise<void>`
  - `uploadPhoto(file: File, cafeId: string): Promise<void>`
  - `deletePhoto(id: string): Promise<void>`
  - `setSelectedPhoto(photo: Photo | null): void`

### statsStore

- **Fichier**: `src/stores/statsStore.ts`
- **État**:
  - `stats: Stats | null`
  - `isLoading: boolean`
  - `error: string | null`
- **Actions**:
  - `fetchStats(): Promise<void>`
  - `refreshStats(): Promise<void>`

### uiStore

- **Fichier**: `src/stores/uiStore.ts`
- **État**:
  - `theme: 'light' | 'dark'`
  - `isMobileMenuOpen: boolean`
  - `activeModal: string | null`
  - `notifications: Notification[]`
  - `sidebarOpen: boolean`
- **Actions**:
  - `setTheme(theme: 'light' | 'dark'): void`
  - `toggleMobileMenu(): void`
  - `openModal(modalId: string): void`
  - `closeModal(): void`
  - `addNotification(notification: Notification): void`
  - `removeNotification(id: string): void`

## Services API

### Structure des Services

Tous les services suivent le pattern suivant :

- Utilisation du client HTTP centralisé (`api/client.ts`)
- Mapping automatique depuis les types OpenAPI
- Gestion d'erreurs standardisée
- Types TypeScript stricts

### auth.service.ts

- `login(credentials: LoginDto): Promise<AuthResponse>`
- `register(data: RegisterDto): Promise<AuthResponse>`
- `refreshToken(token: string): Promise<AuthResponse>`
- `logout(): Promise<void>`

### cafes.service.ts

- `getCafes(params?: CafeQueryParams): Promise<PaginatedResponse<Cafe>>`
- `getCafeById(id: string): Promise<Cafe>`
- `createCafe(data: CreateCafeDto): Promise<Cafe>`
- `updateCafe(id: string, data: UpdateCafeDto): Promise<Cafe>`
- `deleteCafe(id: string): Promise<void>`
- `searchCafes(query: string): Promise<Cafe[]>`

### photos.service.ts

- `getPhotos(params?: PhotoQueryParams): Promise<PaginatedResponse<Photo>>`
- `getPhotoById(id: string): Promise<Photo>`
- `uploadPhoto(file: File, cafeId: string): Promise<Photo>`
- `deletePhoto(id: string): Promise<void>`
- `getPhotosByCafe(cafeId: string): Promise<Photo[]>`

### stats.service.ts

- `getStats(): Promise<Stats>`
- `getCafeStats(cafeId: string): Promise<CafeStats>`

### users.service.ts

- `getCurrentUser(): Promise<User>`
- `updateUser(data: UpdateUserDto): Promise<User>`
- `deleteUser(): Promise<void>`

### Mapping OpenAPI

Le fichier `services/mapping/openapi-mapper.ts` contient les fonctions de mapping :

- Conversion des types OpenAPI vers types frontend
- Normalisation des réponses API
- Gestion des dates, enums, etc.

## Hooks Personnalisés

### useAuth

- Retourne : `{ user, isAuthenticated, login, logout, isLoading }`
- Utilise : `authStore`

### useCafes

- Retourne : `{ cafes, currentCafe, filters, fetchCafes, setFilters, isLoading }`
- Utilise : `cafesStore`

### usePhotos

- Retourne : `{ photos, fetchPhotos, uploadPhoto, isLoading }`
- Utilise : `photosStore`

## Types Principaux

### Auth Types

```typescript
interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
}

interface LoginDto {
  username: string;
  password: string;
}

interface RegisterDto {
  username: string;
  password: string;
  name: string;
}
```

### Cafe Types

```typescript
interface Cafe {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  rating: number;
  photoUrl?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

interface CafeFilters {
  search?: string;
  minRating?: number;
  location?: { lat: number; lng: number; radius: number };
}
```

### Photo Types

```typescript
interface Photo {
  id: string;
  url: string;
  thumbnailUrl?: string;
  cafeId: string;
  userId: string;
  caption?: string;
  createdAt: string;
}
```

## Configuration

### Routes

Voir `src/config/routes.tsx` pour la configuration complète des routes avec leurs props.

### Variables d'Environnement

```env
VITE_API_BASE_URL=http://localhost:3001
VITE_APP_NAME=Broffee
VITE_ENABLE_DEV_TOOLS=true
```

## Principes d'Architecture

1. **Mobile First** : Tous les composants sont conçus pour mobile en premier
2. **Composition** : Préférer la composition à l'héritage
3. **Separation of Concerns** : Séparation claire entre UI, logique métier, et données
4. **Type Safety** : TypeScript strict partout
5. **Performance** : Lazy loading, code splitting, memoization
6. **Accessibility** : ARIA, navigation clavier, contraste
7. **Error Handling** : Error boundaries, gestion d'erreurs API centralisée
