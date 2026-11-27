import Spinner from './Spinner.jsx';

export default {
    title: 'Atomes/Spinner',
    component: Spinner,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        label: 'Chargement…',
        size: 'medium',
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        label: { control: 'text', description: 'Texte affiché à côté du cercle.' },
        size: { control: 'select', options: ['medium', 'small'], description: 'Taille du cercle et du texte.' },
    },
};

export const Defaut = {};

export const Petit = {
    args: { size: 'small' },
};

export const TextePersonnalise = {
    args: { label: 'Chargement des membres…' },
};
