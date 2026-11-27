import { Routes, Route, Navigate } from 'react-router';
import PrivateRoute from './PrivateRoute';
import LoginPage from '../components/pages/LoginPage/LoginPage.jsx';
import DashboardPage from '../components/pages/DashboardPage/DashboardPage.jsx';
import BooksPage from '../components/pages/BooksPage/BooksPage.jsx';
import BookDetailsPage from '../components/pages/BookDetailsPage/BookDetailsPage.jsx';
import BookFormPage from '../components/pages/BookFormPage/BookFormPage.jsx';
import LoansPage from '../components/pages/LoansPage/LoansPage.jsx';
import MembersPage from '../components/pages/MembersPage/MembersPage.jsx';
import NotFoundPage from '../components/pages/NotFoundPage/NotFoundPage.jsx';

export default function AppRoutes({ user }) {
    return (
        <Routes>
            {/* Already logged in? The login page sends you to the dashboard */}
            <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage />} />

            {/* Every route inside this group needs a logged-in user */}
            <Route element={<PrivateRoute isAuthenticated={Boolean(user)} />}>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/livres" element={<BooksPage />} />
                <Route path="/livres/nouveau" element={<BookFormPage />} />
                <Route path="/livres/:id" element={<BookDetailsPage />} />
                <Route path="/livres/:id/modifier" element={<BookFormPage />} />
                <Route path="/emprunts" element={<LoansPage />} />
                <Route path="/membres" element={<MembersPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}
