import { useId, useState } from 'react';
import Logo from '../../atoms/Logo/Logo.jsx';
import Link from '../../atoms/Link/Link.jsx';
import Button from '../../atoms/Button/Button.jsx';
import FormField from '../../molecules/FormField/FormField.jsx';
import { loginFormDefaults } from './LoginForm.defaults';
import './LoginForm.css';

export default function LoginForm (props){
    const {
        logoText,
        title,
        subtitle,
        submitLabel,
        isLoading,
        errorMessage,
        onSubmit,
        onForgotPassword,
        onSignUp,
        customClassName,
    } = {
        ...loginFormDefaults,
        ...props
    };

    // What the user types
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // Error found by the form itself (empty fields)
    const [formError, setFormError] = useState('');

    // Unique id so each Label is linked to its Input
    const id = useId();

    console.log('[LoginForm] render', { email, isLoading });

    const handleSubmit = (event) => {
        event.preventDefault(); // stop the page from reloading
        console.log('[LoginForm] submit clicked, email:', email);

        if (!email || !password) {
            console.log('[LoginForm] validation failed: empty field');
            setFormError('Veuillez remplir tous les champs.');
            return;
        }

        console.log('[LoginForm] validation ok, sending data to parent');
        setFormError('');
        onSubmit({ email, password });
    };

    const handleForgotPassword = () => {
        console.log('[LoginForm] forgot password clicked');
        onForgotPassword();
    };

    const handleSignUp = () => {
        console.log('[LoginForm] sign up clicked');
        onSignUp();
    };

    // Our own error first, otherwise the one sent by the parent (ex: wrong password)
    const error = formError || errorMessage;

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className={`login-form ${customClassName}`}
        >
            <div className="login-form__header">
                <Logo text={logoText} />
                <h2 className="login-form__title">{title}</h2>
                <p className="login-form__subtitle">{subtitle}</p>
            </div>

            <FormField
                id={`${id}-email`}
                label="Email"
                required
                name="email"
                type="email"
                placeholder="exemple@mail.com"
                autoComplete="email"
                value={email}
                hasError={Boolean(error)}
                disabled={isLoading}
                onChange={(event) => setEmail(event.target.value)}
            />

            <FormField
                id={`${id}-password`}
                label="Mot de passe"
                required
                name="password"
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                value={password}
                hasError={Boolean(error)}
                disabled={isLoading}
                onChange={(event) => setPassword(event.target.value)}
                labelAction={
                    <Link
                        label="Mot de passe oublié ?"
                        href="#mot-de-passe-oublie"
                        customClassName="login-form__small-link"
                        onClick={handleForgotPassword}
                    />
                }
            />

            {error && <p className="login-form__error" role="alert">{error}</p>}

            <Button
                type="submit"
                label={isLoading ? 'Connexion…' : submitLabel}
                disabled={isLoading}
                customClassName="login-form__submit"
            />

            <p className="login-form__footer">
                Pas encore de compte ?{' '}
                <Link
                    label="Créer un compte"
                    href="#inscription"
                    customClassName="login-form__small-link"
                    onClick={handleSignUp}
                />
            </p>
        </form>
    );
}
