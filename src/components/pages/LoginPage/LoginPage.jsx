import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import LoginForm from '../../organisms/LoginForm/LoginForm.jsx';
import { login } from '../../../store/authSlice';
import { appConfig } from '../../../config/appConfig';
import { useDocumentTitle } from '../../../hooks/useDocumentTitle';
import './LoginPage.css';

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // useRef keeps the timer id between renders without causing a new render
    const timerRef = useRef(null);

    useDocumentTitle('Connexion');

    // LIFECYCLE (unmount): if we leave the page during the fake wait, cancel the timer
    useEffect(() => {
        return () => {
            console.log('[LoginPage] unmounted: cancel the timer');
            clearTimeout(timerRef.current);
        };
    }, []);

    const handleSubmit = ({ email, password }) => {
        console.log('[LoginPage] checking:', email);
        setIsLoading(true);
        setErrorMessage('');

        // No real server: we pretend to wait 1 second for the answer
        timerRef.current = setTimeout(() => {
            setIsLoading(false);

            if (password !== appConfig.demoPassword) {
                console.log('[LoginPage] wrong password');
                setErrorMessage('Email ou mot de passe incorrect.');
                return;
            }

            console.log('[LoginPage] login ok');
            // "yassin@mail.com" -> name "Yassin"
            const name = email.split('@')[0];
            dispatch(login({ name: name.charAt(0).toUpperCase() + name.slice(1), email }));
            navigate('/');
        }, 1000);
    };

    return (
        <div className="login-page">
            <LoginForm
                logoText={appConfig.name}
                subtitle="Espace bibliothécaire. Mot de passe de démo : 1234"
                isLoading={isLoading}
                errorMessage={errorMessage}
                onSubmit={handleSubmit}
            />
        </div>
    );
}
