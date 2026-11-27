import { fn } from 'storybook/test';
import Button from './Button.jsx';

export default {
    title: 'Atomes/Button',
    component: Button,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        label: 'Enregistrer',
        type: 'button',
        variant: 'primary',
        size: 'medium',
        disabled: false,
        title: 'Enregistrer les modifications',
        onClick: fn(),
    },
    argTypes: {
        customClassName: { control: 'text' },
        label: { control: 'text' },
        disabled: { control: 'boolean' },
        title: { control: 'text', description: 'Infobulle transmise au bouton via ...rest.' },
        variant: { control: 'select', options: ['primary', 'secondary', 'danger', 'ghost'], description: 'Style du bouton.' },
        size: { control: 'select', options: ['medium', 'small'], description: 'Taille du bouton (small dans les tableaux).' },
        type: { control: 'select', options: ['button', 'submit', 'reset'] },
    },
    
};

export const Primaire = {};
export const Secondaire = { args: { variant: 'secondary' } };
export const Danger = { args: { variant: 'danger', label: 'Supprimer' } };
export const Discret = { args: { variant: 'ghost', label: 'Annuler' } };
export const Petit = { args: { size: 'small', label: 'Modifier' } };
export const DesactiveTestCrossAhmed = { args: { disabled: true } };
export const Ahmed ={ args: { title: 'tesssssssssssssssssssssssst' } };

export const TestOnClick = {
    args: {
        label: 'Tester le clic',
        onClick: () => alert('La fonction onClick a été appelée !'),
    },
};
