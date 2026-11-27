import { Navigate, Outlet } from 'react-router';

// Guards a group of routes: logged in -> show the page (Outlet), otherwise -> login page
export default function PrivateRoute({ isAuthenticated }) {
    return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
