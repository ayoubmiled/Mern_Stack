import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// [S8] STEP 4 - <ProtectedRoute> guard: hides a link is NOT security.
// Any visitor can type /nouveau manually -> this sentinel component reads
// state.auth.user from Redux and blocks the page when nobody is signed in.
export default function ProtectedRoute({ children }) {
  const user = useSelector((state) => state.auth.user);
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
