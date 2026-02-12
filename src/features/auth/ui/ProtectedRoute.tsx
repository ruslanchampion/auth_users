import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "features/auth/model/AuthContext";

type ProtectedRouteProps = {
  children: React.ReactElement;
};

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children
}) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
};

