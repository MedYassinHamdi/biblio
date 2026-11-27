import { fn } from 'storybook/test';
import FormField from './FormField.jsx';
import Link from '../../atoms/Link/Link.jsx';

export default {
    title: 'Molécules/FormField',
    component: FormField,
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
        id: 'email',
        label: 'Email',
        name: 'email',
        type: 'email',
        placeholder: 'exemple@mail.com',
        required: false,
        disabled: false,
        hasError: false,
        errorMessage: '',
        onChange: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        id: { control: 'text', description: "Relie le Label à l'Input (et au message d'erreur)." },
        label: { control: 'text', description: 'Texte du Label au-dessus du champ.' },
        name: { control: 'text', description: "Nom du champ (envoyé à l'Input)." },
        type: { control: 'select', options: ['text', 'email', 'password', 'number'], description: "Type de l'Input." },
        placeholder: { control: 'text', description: 'Texte gris quand le champ est vide.' },
        required: { control: 'boolean', description: 'Ajoute une étoile rouge au Label.' },
        disabled: { control: 'boolean', description: 'Désactive le champ.' },
        hasError: { control: 'boolean', description: 'Bordure rouge sans message (erreur affichée ailleurs).' },
        errorMessage: { control: 'text', description: 'Message rouge sous le champ. Rend aussi la bordure rouge.' },
        labelAction: { control: false, description: 'Élément optionnel à droite du Label (ex : un lien).' },
    },
};

export const Defaut = {};

export const Obligatoire = {
    args: { required: true },
};

export const AvecErreur = {
    args: { required: true, errorMessage: 'Adresse email invalide.' },
};

export const MotDePasse = {
    args: { id: 'password', name: 'password', label: 'Mot de passe', type: 'password', placeholder: '••••••••' },
};

export const AvecLienAction = {
    args: {
        id: 'password',
        name: 'password',
        label: 'Mot de passe',
        type: 'password',
        placeholder: '••••••••',
        labelAction: <Link label="Mot de passe oublié ?" href="#" style={{ fontSize: '0.85rem', color: '#007bff' }} />,
    },
};

export const Desactive = {
    args: { disabled: true },
};
