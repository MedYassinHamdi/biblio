import Badge from './Badge.jsx';

export default {
    title: 'Atomes/Badge',
    component: Badge,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        label: 'Disponible',
        tone: 'success',
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        label: { control: 'text', description: 'Texte du badge.' },
        tone: { control: 'select', options: ['neutral', 'success', 'warning', 'danger'], description: 'Couleur selon le sens : neutre, ok, attention, problème.' },
    },
};

export const Disponible = {};

export const EnCours = {
    args: { label: 'En cours', tone: 'warning' },
};

export const EnRetard = {
    args: { label: 'En retard', tone: 'danger' },
};

export const Rendu = {
    args: { label: 'Rendu', tone: 'neutral' },
};
