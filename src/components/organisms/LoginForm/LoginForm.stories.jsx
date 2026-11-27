import { fn } from 'storybook/test';
import LoginForm from './LoginForm.jsx';

export default {
    title: 'Organismes/LoginForm',
    component: LoginForm,
    tags: ['autodocs'],
    parameters: { layout: 'fullscreen' },
    // Grey page behind the form, like a real login page
    decorators: [
        (Story) => (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem 1rem', background: 'var(--color-bg)' }}>
                <Story />
            </div>
        ),
    ],
    args: {
        customClassName: '',
        logoText: 'Biblio',
        title: 'Connexion',
        subtitle: 'Connectez-vous pour accéder à votre espace.',
        submitLabel: 'Se connecter',
        isLoading: false,
        errorMessage: '',
        onSubmit: fn(),
        onForgotPassword: fn(),
        onSignUp: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        logoText: { control: 'text', description: "Nom de l'application en haut du formulaire." },
        title: { control: 'text', description: 'Titre du formulaire.' },
        subtitle: { control: 'text', description: 'Petite phrase sous le titre.' },
        submitLabel: { control: 'text', description: 'Texte du bouton.' },
        isLoading: { control: 'boolean', description: 'Bloque le formulaire pendant la connexion.' },
        errorMessage: { control: 'text', description: 'Erreur envoyée par le parent (ex : mot de passe incorrect).' },
        onSubmit: { description: 'Appelée avec { email, password } quand les champs sont remplis.' },
        onForgotPassword: { description: 'Appelée au clic sur « Mot de passe oublié ? ».' },
        onSignUp: { description: 'Appelée au clic sur « Créer un compte ».' },
    },
};

export const Defaut = {};

export const AvecErreur = {
    args: { errorMessage: 'Email ou mot de passe incorrect.' },
};

export const Chargement = {
    args: { isLoading: true },
};

export const TestSubmit = {
    args: {
        onSubmit: (data) => alert(`Connexion avec : ${data.email}`),
    },
};
