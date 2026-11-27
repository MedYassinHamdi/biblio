import { fn } from 'storybook/test';
import Logo from './Logo.jsx';

export default {
    title: 'Atomes/Logo',
    component: Logo,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        text: 'Biblio',
        href: '#',
        onClick: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        text: { control: 'text', description: "Nom de l'application." },
        href: { control: 'text', description: 'Page ouverte au clic (souvent la page d’accueil).' },
    },
};

export const Defaut = {};

export const NomPersonnalise = {
    args: { text: 'ScolarHub' },
};
