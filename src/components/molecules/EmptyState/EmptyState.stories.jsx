import { fn } from 'storybook/test';
import EmptyState from './EmptyState.jsx';

export default {
    title: 'Molécules/EmptyState',
    component: EmptyState,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        title: 'Aucun livre trouvé',
        message: 'Essayez un autre titre ou un autre auteur.',
        actionLabel: 'Effacer la recherche',
        onAction: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        title: { control: 'text', description: 'Phrase principale.' },
        message: { control: 'text', description: 'Explication : comment remplir cette zone.' },
        actionLabel: { control: 'text', description: 'Texte du bouton. Vide = pas de bouton.' },
        onAction: { description: 'Appelée au clic sur le bouton.' },
    },
};

export const AvecAction = {};

export const SansAction = {
    args: { title: 'Aucun retard', message: 'Tous les livres sont rendus à temps.', actionLabel: '' },
};
