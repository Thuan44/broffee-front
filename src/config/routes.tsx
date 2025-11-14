import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';

// Lazy loading des pages pour optimiser le bundle
const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage'));
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage'));
const AddCoffeePage = lazy(() => import('../pages/coffees/AddCoffeePage'));
const CoffeeListingPage = lazy(
  () => import('../pages/coffees/CoffeeListingPage')
);
// const CafeDetailPage = lazy(() => import('../pages/coffees/CafeDetailPage'));
// const GalleryPage = lazy(() => import('../pages/gallery/GalleryPage'));
// const SettingsPage = lazy(() => import('../pages/settings/SettingsPage'));

/**
 * Configuration des routes de l'application
 *
 * Chaque route définit :
 * - path: Le chemin de l'URL
 * - component: Le composant de page à rendre
 * - props: Les props attendues par le composant
 * - isProtected: Si la route nécessite une authentification
 * - layout: Le layout à utiliser (default, minimal, etc.)
 */

export interface RouteConfig {
  path: string;
  component: React.ComponentType<any>;
  props?: Record<string, any>;
  isProtected?: boolean;
  layout?: 'default' | 'minimal' | 'none';
  title?: string;
  description?: string;
}

export const routes: RouteConfig[] = [
  // Routes d'authentification (non protégées, layout minimal)
  {
    path: '/connexion',
    component: LoginPage,
    props: {},
    isProtected: false,
    layout: 'minimal',
    title: 'Connexion',
    description: "Page de connexion à l'application Broffee",
  },
  {
    path: '/inscription',
    component: RegisterPage,
    props: {},
    isProtected: false,
    layout: 'minimal',
    title: 'Inscription',
    description: "Page d'inscription à l'application Broffee",
  },

  // Routes principales (protégées, layout par défaut)
  {
    path: '/',
    component: DashboardPage,
    props: {},
    isProtected: true,
    layout: 'default',
    title: 'Tableau de bord',
    description: 'Tableau de bord principal avec statistiques et aperçu',
  },
  {
    path: '/ajouter-cafe',
    component: AddCoffeePage,
    props: {},
    isProtected: true,
    layout: 'default',
    title: 'Ajouter un café',
    description: "Formulaire d'ajout d'un nouveau café",
  },
  {
    path: '/cafes',
    component: CoffeeListingPage,
    props: {
      // Query params supportés:
      // - search?: string (recherche textuelle)
      // - minRating?: number (note minimale)
      // - location?: string (coordonnées lat,lng)
      // - page?: number (pagination)
      // - limit?: number (nombre d'éléments par page)
    },
    isProtected: true,
    layout: 'default',
    title: 'Liste des cafés',
    description: 'Liste de tous les cafés avec filtres et recherche',
  },
  // {
  //   path: '/cafes/:id',
  //   component: CafeDetailPage,
  //   props: {
  //     // Route params:
  //     // - id: string (ID du café)
  //     // Query params supportés:
  //     // - tab?: 'info' | 'photos' | 'reviews' (onglet actif)
  //   },
  //   isProtected: true,
  //   layout: 'default',
  //   title: 'Détails du café',
  //   description:
  //     "Page détaillée d'un café avec photos, évaluations et informations",
  // },
  // {
  //   path: '/gallery',
  //   component: GalleryPage,
  //   props: {
  //     // Query params supportés:
  //     // - cafeId?: string (filtrer par café)
  //     // - userId?: string (filtrer par utilisateur)
  //     // - page?: number (pagination)
  //     // - limit?: number (nombre d'éléments par page)
  //   },
  //   isProtected: true,
  //   layout: 'default',
  //   title: 'Galerie',
  //   description: 'Galerie de photos des cafés',
  // },
  // {
  //   path: '/settings',
  //   component: SettingsPage,
  //   props: {
  //     // Query params supportés:
  //     // - tab?: 'profile' | 'preferences' | 'account' (onglet actif)
  //   },
  //   isProtected: true,
  //   layout: 'default',
  //   title: 'Paramètres',
  //   description: 'Paramètres utilisateur et préférences',
  // },
];

/**
 * Routes React Router formatées pour react-router-dom
 */
export const routerRoutes: RouteObject[] = routes.map((route) => ({
  path: route.path,
  element: <route.component {...route.props} />,
}));

/**
 * Route par défaut (redirection)
 */
export const defaultRoute = '/dashboard';

/**
 * Route de fallback (404)
 */
export const notFoundRoute = '/dashboard';

/**
 * Routes publiques (accessibles sans authentification)
 */
export const publicRoutes = routes
  .filter((route) => !route.isProtected)
  .map((route) => route.path);

/**
 * Routes protégées (nécessitent une authentification)
 */
export const protectedRoutes = routes
  .filter((route) => route.isProtected)
  .map((route) => route.path);

/**
 * Helper pour obtenir la configuration d'une route par son path
 */
export function getRouteConfig(path: string): RouteConfig | undefined {
  return routes.find((route) => {
    // Gestion des routes dynamiques (ex: /cafes/:id)
    const routePath = route.path.replace(/:[^/]+/g, '[^/]+');
    const regex = new RegExp(`^${routePath}$`);
    return regex.test(path);
  });
}

/**
 * Helper pour obtenir les paramètres d'une route dynamique
 */
export function extractRouteParams(
  routePath: string,
  currentPath: string
): Record<string, string> {
  const params: Record<string, string> = {};
  const routeParts = routePath.split('/');
  const pathParts = currentPath.split('/');

  routeParts.forEach((part, index) => {
    if (part.startsWith(':')) {
      const paramName = part.slice(1);
      params[paramName] = pathParts[index] || '';
    }
  });

  return params;
}
