import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import NotificationToast from '../components/NotificationToast';
import { useTheme } from '../context/ThemeContext';

// [S7] Persistent layout shell: Navbar + Footer are mounted ONCE for all child
// routes; only the <Outlet /> slot is swapped when the URL changes (0 reload).
export default function RootLayout() {
  const { theme } = useTheme(); // [S6] drives the light/dark CSS palette

  return (
    <div className={`app-wrapper ${theme}`}>
      <Navbar />
      <main className="container">
        {/* React Router injects the active child page here */}
        <Outlet />
      </main>
      <Footer />
      {/* [S6 Challenge 3] global toast notifications */}
      <NotificationToast />
    </div>
  );
}
