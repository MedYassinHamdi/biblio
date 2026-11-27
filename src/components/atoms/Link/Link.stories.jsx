import { fn } from 'storybook/test';
import Link from './Link.jsx';

export default {
    title: 'Atomes/Link',
    component: Link,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        label: 'Accueil',
        href: '#accueil',
        isActive: false,
        onClick: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        label: { control: 'text', description: 'Texte du lien.' },
        href: { control: 'text', description: 'Adresse vers laquelle le lien pointe.' },
        isActive: { control: 'boolean', description: 'Souligne le lien de la page actuelle.' },
    },
};

export const Defaut = {};

export const Actif = {
    args: { isActive: true },
};
