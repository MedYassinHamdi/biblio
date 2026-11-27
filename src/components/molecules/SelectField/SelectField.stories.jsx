import { fn } from 'storybook/test';
import SelectField from './SelectField.jsx';

export default {
    title: 'Molécules/SelectField',
    component: SelectField,
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div style={{ maxWidth: '22rem' }}>
                <Story />
            </div>
        ),
    ],
    args: {
        customClassName: '',
        id: 'category',
        label: 'Catégorie',
        name: 'category',
        placeholder: 'Choisir une catégorie',
        options: [
            { value: 'Roman', label: 'Roman' },
            { value: 'Jeunesse', label: 'Jeunesse' },
            { value: 'Sciences', label: 'Sciences' },
        ],
        required: false,
        hasError: false,
        errorMessage: '',
        onChange: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        id: { control: 'text', description: 'Relie le Label à la liste (et au message d’erreur).' },
        label: { control: 'text', description: 'Texte au-dessus de la liste.' },
        name: { control: 'text', description: 'Nom du champ (envoyé au Select).' },
        placeholder: { control: 'text', description: 'Premier choix vide.' },
        options: { control: 'object', description: 'Liste des choix : { value, label }.' },
        required: { control: 'boolean', description: 'Ajoute une étoile rouge au Label.' },
        hasError: { control: 'boolean', description: 'Bordure rouge sans message.' },
        errorMessage: { control: 'text', description: 'Message rouge sous la liste.' },
    },
};

export const Defaut = {};

export const Obligatoire = {
    args: { required: true },
};

export const AvecErreur = {
    args: { required: true, errorMessage: 'Catégorie est obligatoire.' },
};
