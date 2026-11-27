import { fn } from 'storybook/test';
import UserMenu from './UserMenu.jsx';

export default {
    title: 'Molécules/UserMenu',
    component: UserMenu,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        user: { name: 'YassinYassmynIslem', imageUrl: '' },
        logoutLabel: 'Déconnexion',
        onLogout: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        user: { control: 'object', description: 'Utilisateur connecté : { name, imageUrl }.' },
        logoutLabel: { control: 'text', description: 'Texte du bouton.' },
        onLogout: { description: 'Appelée au clic sur le bouton.' },
    },
};

export const AvecInitiales = {};

export const AvecPhoto = {
    args: { user: { name: 'Yassin Islem', imageUrl: 'https://randomuser.me/api/portraits/men/32.jpg' } },
};

export const NomLong = {
    args: { user: { name: 'Yassin Yassmyn Islem Ben Salah', imageUrl: '' } },
};
