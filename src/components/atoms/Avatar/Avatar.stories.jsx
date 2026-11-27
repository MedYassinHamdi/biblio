import Avatar from './Avatar.jsx';

export default {
    title: 'Atomes/Avatar',
    component: Avatar,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        name: 'YassinYassmynIslem',
        imageUrl: '',
        size: 'medium',
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        name: { control: 'text', description: "Nom de l'utilisateur, sert pour les initiales et le texte alternatif." },
        imageUrl: { control: 'text', description: 'Lien de la photo. Vide = affiche les initiales.' },
        size: { control: 'select', options: ['small', 'medium', 'large'], description: "Taille de l'avatar." },
    },
};

export const Initiales = {};

export const AvecPhoto = {
    args: { imageUrl: 'https://randomuser.me/api/portraits/men/32.jpg' },
};

export const Petit = {
    args: { size: 'small' },
};

export const Grand = {
    args: { size: 'large' },
};
