import { fn } from 'storybook/test';
import DynamicForm from './DynamicForm.jsx';

const bookFields = [
    { name: 'title', label: 'Titre', type: 'text', placeholder: "Ex : L'Étranger", required: true, width: 'full' },
    { name: 'author', label: 'Auteur', type: 'text', required: true },
    {
        name: 'category',
        label: 'Catégorie',
        type: 'select',
        placeholder: 'Choisir…',
        required: true,
        options: [
            { value: 'Roman', label: 'Roman' },
            { value: 'Sciences', label: 'Sciences' },
        ],
    },
    { name: 'year', label: 'Année', type: 'number', min: 1000 },
    { name: 'copies', label: 'Exemplaires', type: 'number', min: 1, required: true },
];

export default {
    title: 'Organismes/DynamicForm',
    component: DynamicForm,
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div style={{ maxWidth: '40rem' }}>
                <Story />
            </div>
        ),
    ],
    args: {
        customClassName: '',
        fields: bookFields,
        initialValues: {},
        submitLabel: 'Enregistrer',
        cancelLabel: 'Annuler',
        resetOnSubmit: false,
        onSubmit: fn(),
        onCancel: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        fields: { control: 'object', description: 'Liste des champs : [{ name, label, type, placeholder, required, min, options, width }]. type "select" = liste déroulante. width "full" = toute la largeur.' },
        initialValues: { control: 'object', description: 'Valeurs de départ (pour modifier un élément existant).' },
        submitLabel: { control: 'text', description: 'Texte du bouton principal.' },
        cancelLabel: { control: 'text', description: 'Texte du bouton Annuler.' },
        resetOnSubmit: { control: 'boolean', description: 'Vide le formulaire après un envoi réussi.' },
        onSubmit: { description: 'Appelée avec les valeurs quand tout est valide (les nombres sont convertis).' },
        onCancel: { description: 'Appelée au clic sur Annuler. null = pas de bouton Annuler.' },
    },
};

export const Ajout = {};

export const Modification = {
    args: {
        initialValues: { title: 'Germinal', author: 'Émile Zola', category: 'Roman', year: 1885, copies: 2 },
        submitLabel: 'Enregistrer les modifications',
    },
};

export const SansAnnuler = {
    args: { onCancel: null },
};

export const UnSeulChamp = {
    args: {
        fields: [{ name: 'email', label: 'Email', type: 'email', required: true, width: 'full' }],
        submitLabel: 'Envoyer',
        onCancel: null,
    },
};
