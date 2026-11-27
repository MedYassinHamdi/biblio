import { fn } from 'storybook/test';
import DataTable from './DataTable.jsx';
import Badge from '../../atoms/Badge/Badge.jsx';

// Sample data for the stories
const sampleRows = [
    { id: '1', title: "L'Étranger", author: 'Albert Camus', year: 1942, available: 2 },
    { id: '2', title: 'Le Petit Prince', author: 'Antoine de Saint-Exupéry', year: 1943, available: 0 },
    { id: '3', title: 'Germinal', author: 'Émile Zola', year: 1885, available: 1 },
];

export default {
    title: 'Organismes/DataTable',
    component: DataTable,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        caption: 'Liste des livres',
        columns: [
            { key: 'title', label: 'Titre' },
            { key: 'author', label: 'Auteur' },
            { key: 'year', label: 'Année' },
        ],
        rows: sampleRows,
        actions: [],
        emptyTitle: 'Aucun livre',
        emptyMessage: 'Ajoutez un premier livre au catalogue.',
        emptyActionLabel: '',
        onEmptyAction: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        caption: { control: 'text', description: 'Titre du tableau pour les lecteurs d’écran (caché).' },
        columns: { control: 'object', description: 'Colonnes : [{ key, label, render? }]. render(row) = affichage personnalisé.' },
        rows: { control: 'object', description: 'Lignes : objets avec un "id" et une valeur par colonne.' },
        actions: { control: 'object', description: 'Boutons par ligne : [{ label, variant, onClick(row), isVisible?(row) }].' },
        emptyTitle: { control: 'text', description: 'Titre affiché quand rows est vide.' },
        emptyMessage: { control: 'text', description: 'Explication affichée quand rows est vide.' },
        emptyActionLabel: { control: 'text', description: 'Bouton de l’état vide. Vide = pas de bouton.' },
        onEmptyAction: { description: 'Appelée au clic sur le bouton de l’état vide.' },
    },
};

export const Simple = {};

export const AvecActions = {
    args: {
        actions: [
            { label: 'Voir', variant: 'ghost', onClick: fn() },
            { label: 'Supprimer', variant: 'danger', onClick: fn() },
        ],
    },
};

export const AvecBadge = {
    args: {
        columns: [
            { key: 'title', label: 'Titre' },
            { key: 'author', label: 'Auteur' },
            {
                key: 'available',
                label: 'Disponibilité',
                render: (row) => row.available > 0
                    ? <Badge label={`${row.available} disponible(s)`} tone="success" />
                    : <Badge label="Indisponible" tone="danger" />,
            },
        ],
    },
};

export const Vide = {
    args: { rows: [], emptyActionLabel: 'Ajouter un livre' },
};
