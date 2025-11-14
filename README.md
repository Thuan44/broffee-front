# Broffee Frontend

Application React Mobile First pour la découverte et le partage de cafés, construite avec React, TypeScript, Zustand, et shadcn-ui.

## 🚀 Stack Technique

- **React 19** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Vite** - Build tool et dev server
- **Zustand** - Gestion d'état globale
- **shadcn-ui** - Composants UI
- **Tailwind CSS** - Styling (Mobile First)
- **React Router** - Navigation
- **React Hook Form** - Gestion de formulaires
- **Zod** - Validation de schémas

## 📁 Structure du Projet

Voir [ARCHITECTURE.md](./ARCHITECTURE.md) pour la structure complète et détaillée.

## 🏃 Démarrage Rapide

### Prérequis

- Node.js 18+
- npm ou yarn

### Installation

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev

# Build de production
npm run build

# Prévisualiser le build
npm run preview
```

## 📝 Conventions de Code

### Nommage

#### Fichiers et Dossiers

- **Composants** : PascalCase (`CafeCard.tsx`, `Header.tsx`)
- **Hooks** : camelCase avec préfixe `use` (`useAuth.ts`, `useCafes.ts`)
- **Stores** : camelCase avec suffixe `Store` (`authStore.ts`, `cafesStore.ts`)
- **Services** : camelCase avec suffixe `service` (`auth.service.ts`, `cafes.service.ts`)
- **Types** : camelCase avec suffixe `types` (`auth.types.ts`, `cafe.types.ts`)
- **Utilitaires** : camelCase (`helpers.ts`, `formatters.ts`)
- **Constantes** : camelCase (`constants.ts`)

#### Variables et Fonctions

- **Variables** : camelCase (`const userName = 'John'`)
- **Fonctions** : camelCase (`function fetchCafes() {}`)
- **Composants** : PascalCase (`const CafeCard = () => {}`)
- **Types/Interfaces** : PascalCase (`interface User {}`, `type Cafe = {}`)
- **Constantes** : UPPER_SNAKE_CASE (`const API_BASE_URL = '...'`)
- **Props** : camelCase avec suffixe `Props` (`interface CafeCardProps {}`)

### Organisation des Fichiers

#### Composants

```typescript
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/authStore';
import type { Cafe } from '@/types/api/cafe.types';

interface CafeCardProps {
  cafe: Cafe;
  onClick?: () => void;
}

export const CafeCard: React.FC<CafeCardProps> = ({ cafe, onClick }) => {
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    onClick?.();
  };

  return (
    <div onClick={handleClick}>
      {/* ... */}
    </div>
  );
};
```

#### Stores Zustand

```typescript
// 1. Imports
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

// 2. Types
interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

// 3. Store
export const useAuthStore = create<AuthState>()(
  devtools(
    (set) => ({
      // État initial
      user: null,
      token: null,
      isLoading: false,

      // Actions
      login: async (username, password) => {
        set({ isLoading: true });
        try {
          // ... logique
        } finally {
          set({ isLoading: false });
        }
      },

      logout: () => {
        set({ user: null, token: null }),
      },
    }),
    { name: 'AuthStore' }
  )
);
```

#### Services API

```typescript
// 1. Imports
import { apiClient } from './client';
import type { Cafe, CreateCafeDto } from '@/types/api/cafe.types';

// 2. Types de réponse
interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// 3. Service
export const cafesService = {
  async getCafes(params?: CafeQueryParams): Promise<PaginatedResponse<Cafe>> {
    const response = await apiClient.get('/cafes', { params });
    return response.data;
  },

  async getCafeById(id: string): Promise<Cafe> {
    const response = await apiClient.get(`/cafes/${id}`);
    return response.data;
  },
};
```

### TypeScript

#### Types vs Interfaces

- **Interfaces** : Pour les objets et props de composants
- **Types** : Pour les unions, intersections, et types utilitaires

```typescript
// ✅ Interface pour props
interface CafeCardProps {
  cafe: Cafe;
  onClick?: () => void;
}

// ✅ Type pour union
type UserRole = 'admin' | 'user' | 'guest';

// ✅ Type pour intersection
type AuthenticatedUser = User & { token: string };
```

#### Strict Mode

- Toujours utiliser le mode strict TypeScript
- Éviter `any`, préférer `unknown` si nécessaire
- Utiliser des types explicites pour les fonctions publiques

### React

#### Composants

- Toujours utiliser des composants fonctionnels
- Utiliser `React.FC` ou annotation de type explicite pour les props
- Extraire la logique réutilisable dans des hooks personnalisés
- Utiliser `React.memo` pour les composants coûteux

```typescript
// ✅ Bon
export const CafeCard: React.FC<CafeCardProps> = React.memo(({ cafe }) => {
  return <div>{cafe.name}</div>;
});

// ❌ Éviter
export function CafeCard({ cafe }) {
  return <div>{cafe.name}</div>;
}
```

#### Hooks

- Toujours suivre les règles des hooks
- Utiliser des hooks personnalisés pour la logique réutilisable
- Nommer les hooks avec le préfixe `use`

```typescript
// ✅ Bon
export function useCafes() {
  const { cafes, fetchCafes } = useCafesStore();
  // ... logique
  return { cafes, fetchCafes, isLoading };
}
```

#### État

- Utiliser `useState` pour l'état local
- Utiliser Zustand pour l'état global
- Éviter le prop drilling

### Styling (Tailwind CSS)

#### Mobile First

- Toujours commencer par les styles mobile
- Utiliser les breakpoints pour les écrans plus grands

```typescript
// ✅ Mobile First
<div className="p-4 md:p-6 lg:p-8">
  <h1 className="text-xl md:text-2xl lg:text-3xl">Titre</h1>
</div>
```

#### Classes

- Utiliser les classes utilitaires Tailwind
- Grouper les classes par catégorie (layout, spacing, typography, etc.)
- Utiliser `cn()` (de shadcn-ui) pour combiner les classes conditionnelles

```typescript
import { cn } from '@/lib/utils';

<div className={cn(
  'p-4 rounded-lg', // Base
  'bg-white dark:bg-gray-800', // Colors
  'hover:shadow-md', // States
  className // Props override
)}>
```

### Imports

#### Ordre des Imports

1. Imports React et bibliothèques externes
2. Imports de composants UI (shadcn-ui)
3. Imports internes (composants, hooks, stores)
4. Imports de types
5. Imports de styles

```typescript
// 1. Externes
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// 2. UI
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

// 3. Internes
import { useAuthStore } from '@/stores/authStore';
import { CafeCard } from '@/components/cafe/CafeCard';

// 4. Types
import type { Cafe } from '@/types/api/cafe.types';

// 5. Styles
import './CafeListing.css';
```

#### Path Aliases

Utiliser les alias de chemins définis dans `tsconfig.json` :

```typescript
// ✅ Bon
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/authStore';
import type { Cafe } from '@/types/api/cafe.types';

// ❌ Éviter
import { Button } from '../../../components/ui/button';
```

### Gestion d'Erreurs

#### Error Boundaries

- Utiliser des Error Boundaries pour capturer les erreurs React
- Afficher des messages d'erreur user-friendly

#### API Errors

- Gérer les erreurs API de manière centralisée
- Afficher des notifications pour les erreurs utilisateur

```typescript
try {
  await cafesService.getCafes();
} catch (error) {
  if (error instanceof ApiError) {
    toast.error(error.message);
  } else {
    toast.error('Une erreur est survenue');
  }
}
```

### Performance

#### Lazy Loading

- Utiliser `React.lazy` pour le code splitting
- Lazy load les pages et composants lourds

```typescript
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage'));
```

#### Memoization

- Utiliser `useMemo` pour les calculs coûteux
- Utiliser `useCallback` pour les fonctions passées en props
- Utiliser `React.memo` pour les composants qui re-render souvent

### Tests

#### Structure

- Créer des fichiers de test à côté des composants
- Nommer les tests : `*.test.tsx` ou `*.spec.tsx`

```typescript
// CafeCard.test.tsx
import { render, screen } from '@testing-library/react';
import { CafeCard } from './CafeCard';

describe('CafeCard', () => {
  it('renders cafe name', () => {
    const cafe = { id: '1', name: 'Test Cafe' };
    render(<CafeCard cafe={cafe} />);
    expect(screen.getByText('Test Cafe')).toBeInTheDocument();
  });
});
```

## 🔧 Configuration

### Variables d'Environnement

Créer un fichier `.env` :

```env
VITE_ENV=develop
VITE_API_BASE_URL=http://localhost:3001/
VITE_APP_NAME=Broffee
VITE_ENABLE_DEV_TOOLS=true
```

### ESLint & Prettier

```bash
# Linter
npm run lint

# Formatter
npm run format
npm run format:check
```

## 📚 Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Architecture détaillée du projet
- [src/config/routes.tsx](./src/config/routes.tsx) - Configuration des routes

## 🤝 Contribution

1. Créer une branche depuis `master`
2. Faire les modifications
3. S'assurer que les tests passent
4. Créer une Pull Request

## 📄 Licence

MIT
