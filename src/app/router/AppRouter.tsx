import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { LoginPage } from "pages/login";
import { UsersPage } from "pages/users";
import { NotFoundPage } from "pages/not-found";
import { AuthProvider } from "features/auth/model/AuthContext";
import { ProtectedRoute } from "features/auth/ui/ProtectedRoute";

export const AppRouter: React.FC = () => {
	return (
		<AuthProvider>
			<Routes>
				<Route path="/" element={<Navigate to="/users" replace />} />
				<Route path="/login" element={<LoginPage />} />
				<Route
					path="/users"
					element={
						<ProtectedRoute>
							<UsersPage />
						</ProtectedRoute>
					}
				/>
				<Route path="*" element={<NotFoundPage />} />
			</Routes>
		</AuthProvider>
	);
};
