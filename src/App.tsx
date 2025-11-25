import { Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { routes, defaultRoute } from './config/routes';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { useCoffees } from './hooks/useCoffees';
import { useAuthStore } from './stores/authStore';

function App() {
  const { user } = useAuthStore();
  const { loadThemes, themes, loadFriends, friends } = useCoffees();
  const { getUserStats, stats } = useAuthStore();

  useEffect(() => {
    if (!user?.id) return;

    const hasThemes = themes.length > 0;
    const hasFriends = friends.length > 0;
    const hasStats = stats !== null;

    if (hasThemes && hasFriends && hasStats) return;

    const fetchUserContext = async () => {
      console.log("Chargement des données de l'utilisateur...");
      await Promise.all([
        hasThemes ? Promise.resolve() : loadThemes(),
        hasFriends ? Promise.resolve() : loadFriends(user.id),
        getUserStats(),
      ]).catch((error) => {
        console.error(
          "Erreur lors du chargement des données de l'utilisateur:",
          error
        );
      });
    };

    void fetchUserContext();
  }, [user?.id, loadThemes, loadFriends, getUserStats]);

  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center">
            <div className="text-center">
              <div className="border-primary inline-block h-32 w-32 animate-spin rounded-full border-4 border-solid border-r-transparent"></div>
              <p className="mt-4 text-sm text-gray-600">Chargement...</p>
            </div>
          </div>
        }
      >
        <Routes>
          {routes.map((route) => {
            const RouteElement = route.component;
            const element = route.isProtected ? (
              <ProtectedRoute>
                <RouteElement {...route.props} />
              </ProtectedRoute>
            ) : (
              <RouteElement {...route.props} />
            );

            return (
              <Route key={route.path} path={route.path} element={element} />
            );
          })}
          <Route path="/" element={<Navigate to={defaultRoute} replace />} />
          <Route path="*" element={<Navigate to={defaultRoute} replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
