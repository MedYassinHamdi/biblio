import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import NavBar from './components/organisms/NavBar/NavBar.jsx';
import AppRoutes from './Routes/AppRoutes.jsx';
import { selectUser, logout } from './store/authSlice';
import { navLinks } from './config/navConfig';
import { appConfig } from './config/appConfig';
import './App.css';

// "/livres/3" -> "/livres", so "Livres" stays underlined on a book page
function getActiveLink(pathname) {
    const match = navLinks.find((link) => link.href !== '/' && pathname.startsWith(link.href));
    return match ? match.href : pathname;
}

export default function App() {
    // The user comes from Redux (saved by redux-persist, so a refresh keeps you logged in)
    const user = useSelector(selectUser);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        console.log('[App] logout');
        dispatch(logout());
        navigate('/login');
    };

    return (
        <div className="app">
            {/* The NavBar only exists when someone is logged in */}
            {user && (
                <NavBar
                    logoText={appConfig.name}
                    links={navLinks}
                    activeLink={getActiveLink(location.pathname)}
                    user={user}
                    onNavigate={(href) => navigate(href)}
                    onLogout={handleLogout}
                />
            )}

            <main className="app-main">
                <AppRoutes user={user} />
            </main>
        </div>
    );
}
