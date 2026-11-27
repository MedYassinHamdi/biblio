import { fn } from 'storybook/test';
import Input from './Input.jsx';

export default {
    title: 'Atomes/Input',
    component: Input,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        id: 'email',
        name: 'email',
        type: 'text',
        placeholder: 'exemple@mail.com',
        hasError: false,
        disabled: false,
        onChange: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        id: { control: 'text', description: 'Identifiant unique, utilisé par le Label (htmlFor).' },
        name: { control: 'text', description: 'Nom du champ, affiché dans les console.log.' },
        type: { control: 'select', options: ['text', 'email', 'password', 'number'], description: 'Type HTML du champ.' },
        placeholder: { control: 'text', description: 'Texte gris affiché quand le champ est vide.' },
        hasError: { control: 'boolean', description: 'Bordure rouge si la valeur est invalide.' },
        disabled: { control: 'boolean', description: 'Désactive le champ.' },
    },
};

export const Defaut = {};

export const MotDePasse = {
    args: { id: 'password', name: 'password', type: 'password', placeholder: '••••••••' },
};

export const AvecErreur = {
    args: { hasError: true },
};

export const Desactive = {
    args: { disabled: true },
};
