import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';

// Lazy loading des pages pour optimiser le bundle
const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage'));
const ResetPasswordPage = lazy(() => import('../pages/auth/ResetPasswordPage'));
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage'));
const AddCoffeePage = lazy(() => import('../pages/coffees/AddCoffeePage'));
const CoffeeListingPage = lazy(
  () => import('../pages/coffees/CoffeeListingPage')
);
const CoffeeDetailPage = lazy(
  () => import('../pages/coffees/CoffeeDetailPage')
);
const UsersPage = lazy(() => import('../pages/users/UsersPage'));
const Gallery = lazy(() => import('../pages/gallery/GalleryPage'));
const ForgotPasswordPage = lazy(
  () => import('../pages/auth/ForgotPasswordPage')
);
const AboutPage = lazy(() => import('../pages/AboutPage'));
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
  {
    path: '/reset-password',
    component: ResetPasswordPage,
    props: {},
    isProtected: false,
    layout: 'minimal',
    title: 'Réinitialisation du mot de passe',
    description: 'Page de réinitialisation du mot de passe',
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
    path: '/modifier-cafe/:id',
    component: AddCoffeePage,
    props: {},
    isProtected: true,
    layout: 'default',
    title: 'Modifier un café',
    description: "Formulaire de modification d'un café",
  },
  {
    path: '/cafes/:page?',
    component: CoffeeListingPage,
    props: {
      page: 1,
    },
    isProtected: true,
    layout: 'default',
    title: 'Liste des cafés',
    description: 'Liste de tous les cafés avec filtres et recherche',
  },
  {
    path: '/cafe/:id',
    component: CoffeeDetailPage,
    props: {
      // Route params:
      // - id: string (ID du café)
      // Query params supportés:
      // - tab?: 'info' | 'photos' | 'reviews' (onglet actif)
    },
    isProtected: true,
    layout: 'default',
    title: 'Détails du café',
    description:
      "Page détaillée d'un café avec photos, évaluations et informations",
  },
  {
    path: '/galerie',
    component: Gallery,
    props: {},
    isProtected: true,
    layout: 'default',
    title: 'Galerie',
    description: 'Galerie de photos des cafés',
  },
  {
    path: '/amis',
    component: UsersPage,
    props: {},
    isProtected: true,
    layout: 'default',
    title: 'Mes amis',
    description: "Liste des amis de l'utilisateur connecté",
  },
  {
    path: '/mot-de-passe-oublie',
    component: ForgotPasswordPage,
    props: {},
    isProtected: false,
    layout: 'default',
    title: 'Mot de passe oublié',
    description: 'Page pour demander la réinitialisation du mot de passe',
  },
  {
    path: '/a-propos',
    component: AboutPage,
    props: {},
    isProtected: false,
    layout: 'default',
    title: 'À propos',
    description: "Page d'information sur l'application Broffee",
  },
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
export const defaultRoute = '/';

/**
 * Route de fallback (404)
 */
export const notFoundRoute = '/';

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
