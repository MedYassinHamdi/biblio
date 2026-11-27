import { fn } from 'storybook/test';
import Select from './Select.jsx';

export default {
    title: 'Atomes/Select',
    component: Select,
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div style={{ maxWidth: '18rem' }}>
                <Story />
            </div>
        ),
    ],
    args: {
        customClassName: '',
        id: 'category',
        name: 'category',
        placeholder: 'Choisir une catégorie',
        options: [
            { value: 'Roman', label: 'Roman' },
            { value: 'Jeunesse', label: 'Jeunesse' },
            { value: 'Informatique', label: 'Informatique' },
        ],
        hasError: false,
        disabled: false,
        onChange: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        id: { control: 'text', description: 'Identifiant, utilisé par le Label (htmlFor).' },
        name: { control: 'text', description: 'Nom du champ, affiché dans les console.log.' },
        placeholder: { control: 'text', description: 'Premier choix vide. Vide = pas de choix vide.' },
        options: { control: 'object', description: 'Liste des choix : { value, label }.' },
        hasError: { control: 'boolean', description: 'Bordure rouge.' },
        disabled: { control: 'boolean', description: 'Désactive la liste.' },
    },
};

export const Defaut = {};

export const SansPlaceholder = {
    args: { placeholder: '' },
};

export const AvecErreur = {
    args: { hasError: true },
};

export const Desactive = {
    args: { disabled: true },
};
