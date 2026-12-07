import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Accueil from './pages/Accueil';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';
import ArticleCreate from './pages/ArticleCreate';
import Login from './pages/Login';
import Register from './pages/Register';
import Shop from './pages/Shop';
import CounterPage from './pages/CounterPage';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute';

// [S7] Declarative nested route table: every page renders inside the
// persistent <RootLayout /> (Navbar + Outlet + Footer) without copy-pasting.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Accueil />} />
        <Route path="articles" element={<ArticleList />} />
        <Route path="articles/:id" element={<ArticleDetail />} />
        {/* [S8] /nouveau is guarded: a guest is redirected to /login */}
        <Route
          path="nouveau"
          element={
            <ProtectedRoute>
              <ArticleCreate />
            </ProtectedRoute>
          }
        />
        <Route path="login" element={<Login />} />
        {/* [S8 Challenge 3] public registration of new authors */}
        <Route path="register" element={<Register />} />
        <Route path="shop" element={<Shop />} />
        <Route path="counter" element={<CounterPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
