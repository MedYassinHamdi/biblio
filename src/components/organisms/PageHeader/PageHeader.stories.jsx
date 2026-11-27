import { fn } from 'storybook/test';
import PageHeader from './PageHeader.jsx';
import LiveClock from '../../atoms/LiveClock/LiveClock.jsx';

export default {
    title: 'Organismes/PageHeader',
    component: PageHeader,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        title: 'Livres',
        description: 'Le catalogue de la bibliothèque.',
        actions: [{ label: 'Ajouter un livre', variant: 'primary', onClick: fn() }],
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        title: { control: 'text', description: 'Titre de la page (balise h1).' },
        description: { control: 'text', description: 'Phrase sous le titre.' },
        actions: { control: 'object', description: 'Boutons à droite : [{ label, variant, onClick }]. Vide = aucun bouton.' },
        children: { control: false, description: 'Contenu en plus sous le titre (ex : une horloge).' },
    },
};

export const AvecAction = {};

export const PlusieursActions = {
    args: {
        title: "L'Étranger",
        description: 'Albert Camus',
        actions: [
            { label: 'Modifier', variant: 'ghost', onClick: fn() },
            { label: 'Supprimer', variant: 'danger', onClick: fn() },
        ],
    },
};

export const SansAction = {
    args: { actions: [] },
};

export const AvecHorloge = {
    args: {
        title: 'Bonjour, Yassin',
        description: "Voici l'état de la bibliothèque aujourd'hui.",
        actions: [],
        children: <LiveClock />,
    },
};
