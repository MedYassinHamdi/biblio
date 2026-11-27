import { fn } from 'storybook/test';
import NavBar from './NavBar.jsx';

export default {
    title: 'Organismes/NavBar',
    component: NavBar,
    tags: ['autodocs'],
    parameters: { layout: 'fullscreen' },
    args: {
        customClassName: '',
        logoText: 'Biblio',
        links: [
            { label: 'Tableau de bord', href: '#accueil' },
            { label: 'Livres', href: '#livres' },
            { label: 'Emprunts', href: '#emprunts' },
        ],
        activeLink: '#accueil',
        user: null,
        onNavigate: fn(),
        onLogin: fn(),
        onLogout: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        logoText: { control: 'text', description: "Nom de l'application à gauche." },
        links: { control: 'object', description: 'Liste des liens : { label, href }.' },
        activeLink: { control: 'text', description: 'href du lien de la page actuelle.' },
        user: { control: 'object', description: 'Utilisateur connecté { name, imageUrl }, ou null.' },
        onNavigate: { description: 'Appelée avec le href au clic sur un lien ou le logo (changement de page sans rechargement).' },
        onLogin: { description: 'Appelée au clic sur « Connexion ».' },
        onLogout: { description: 'Appelée au clic sur « Déconnexion ».' },
    },
};

export const NonConnecte = {};

export const Connecte = {
    args: { user: { name: 'YassinYassmynIslem', imageUrl: '' } },
};

export const PageLivres = {
    args: { activeLink: '#livres' },
};

export const SansLiens = {
    args: { links: [] },
};
