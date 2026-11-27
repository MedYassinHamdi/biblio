import StatsBar from './StatsBar.jsx';

export default {
    title: 'Organismes/StatsBar',
    component: StatsBar,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        items: [
            { label: 'Titres au catalogue', value: 8 },
            { label: 'Exemplaires disponibles', value: 17, hint: 'sur 20', tone: 'success' },
            { label: 'Emprunts en cours', value: 3 },
            { label: 'En retard', value: 1, hint: 'à relancer', tone: 'danger' },
        ],
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        items: { control: 'object', description: 'Chiffres affichés : [{ label, value, hint, tone }]. Ajouter un objet = ajouter un chiffre.' },
    },
};

export const Defaut = {};

export const DeuxChiffres = {
    args: {
        items: [
            { label: 'Membres', value: 5 },
            { label: 'Emprunts ce mois', value: 12 },
        ],
    },
};
