import { fn } from 'storybook/test';
import NavLinks from './NavLinks.jsx';

export default {
    title: 'Molécules/NavLinks',
    component: NavLinks,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        links: [
            { label: 'Tableau de bord', href: '#accueil' },
            { label: 'Livres', href: '#livres' },
            { label: 'Emprunts', href: '#emprunts' },
        ],
        activeLink: '',
        onNavigate: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        links: { control: 'object', description: 'Liste des liens : { label, href }.' },
        activeLink: { control: 'text', description: 'href du lien de la page actuelle (bleu + souligné).' },
        onNavigate: { description: 'Appelée avec le href au clic. Vide = le navigateur suit le lien.' },
    },
};

export const Defaut = {};

export const LienActif = {
    args: { activeLink: '#livres' },
};

export const Vide = {
    args: { links: [] },
};
