import { fn } from 'storybook/test';
import ConfirmDialog from './ConfirmDialog.jsx';

export default {
    title: 'Organismes/ConfirmDialog',
    component: ConfirmDialog,
    tags: ['autodocs'],
    parameters: {
        // A modal covers the page: in Docs, show each story in its own frame
        docs: { story: { inline: false, height: '320px' } },
    },
    args: {
        customClassName: '',
        isOpen: true,
        title: 'Supprimer ce livre ?',
        message: "« L'Étranger » sera retiré du catalogue. Cette action est définitive.",
        confirmLabel: 'Supprimer',
        confirmVariant: 'danger',
        cancelLabel: 'Annuler',
        onConfirm: fn(),
        onCancel: fn(),
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        isOpen: { control: 'boolean', description: 'Ouvre ou ferme la fenêtre (le useEffect réagit à ce changement).' },
        title: { control: 'text', description: 'Question posée.' },
        message: { control: 'text', description: 'Conséquence de l’action.' },
        confirmLabel: { control: 'text', description: 'Texte du bouton de confirmation.' },
        confirmVariant: { control: 'select', options: ['danger', 'primary'], description: 'Style du bouton de confirmation.' },
        cancelLabel: { control: 'text', description: 'Texte du bouton Annuler.' },
        onConfirm: { description: 'Appelée au clic sur le bouton de confirmation.' },
        onCancel: { description: 'Appelée sur Annuler ou la touche Échap.' },
    },
};

export const Suppression = {};

export const Retour = {
    args: {
        title: 'Marquer comme rendu ?',
        message: 'Le livre redevient disponible pour les autres lecteurs.',
        confirmLabel: 'Confirmer le retour',
        confirmVariant: 'primary',
    },
};
