import { fn } from 'storybook/test';
import SearchBar from './SearchBar.jsx';

export default {
    title: 'Molécules/SearchBar',
    component: SearchBar,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        id: 'search',
        label: 'Rechercher un livre',
        placeholder: 'Titre, auteur ou catégorie…',
        value: '',
        clearLabel: 'Effacer',
        onChange: fn(),
        onClear: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        id: { control: 'text', description: 'Identifiant du champ (relie le Label caché).' },
        label: { control: 'text', description: 'Texte lu par les lecteurs d’écran (caché à l’écran).' },
        placeholder: { control: 'text', description: 'Texte gris quand le champ est vide.' },
        value: { control: 'text', description: 'Texte recherché. Non vide = le bouton Effacer apparaît.' },
        clearLabel: { control: 'text', description: 'Texte du bouton.' },
        onChange: { description: 'Appelée à chaque touche.' },
        onClear: { description: 'Appelée au clic sur « Effacer ».' },
    },
};

export const Vide = {};

export const AvecTexte = {
    args: { value: 'Camus' },
};
