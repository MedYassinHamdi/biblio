import Label from './Label.jsx';

export default {
    title: 'Atomes/Label',
    component: Label,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        text: 'Adresse email',
        htmlFor: 'email',
        required: false,
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        text: { control: 'text', description: 'Texte affiché dans le label.' },
        htmlFor: { control: 'text', description: "id de l'input lié à ce label." },
        required: { control: 'boolean', description: 'Affiche une étoile rouge si le champ est obligatoire.' },
    },
};

export const Defaut = {};

export const Obligatoire = {
    args: { required: true },
};

export const TexteLong = {
    args: { text: 'Veuillez saisir votre adresse email professionnelle' },
};
