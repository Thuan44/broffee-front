import { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { routes, defaultRoute } from './config/routes';
import { ProtectedRoute } from './components/layout/ProtectedRoute';

function App() {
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
