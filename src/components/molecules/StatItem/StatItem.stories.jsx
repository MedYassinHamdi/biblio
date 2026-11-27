import StatItem from './StatItem.jsx';

export default {
    title: 'Molécules/StatItem',
    component: StatItem,
    tags: ['autodocs'],
    // StatItem renders <dt>/<dd>, so the story wraps it in a <dl>
    decorators: [
        (Story) => (
            <dl style={{ margin: 0 }}>
                <Story />
            </dl>
        ),
    ],
    args: {
        customClassName: '',
        label: 'Titres au catalogue',
        value: 8,
        hint: '',
        tone: 'neutral',
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        label: { control: 'text', description: 'Ce que le nombre représente.' },
        value: { control: 'number', description: 'Le nombre affiché en grand.' },
        hint: { control: 'text', description: 'Petite note colorée sous le nombre (optionnelle).' },
        tone: { control: 'select', options: ['neutral', 'success', 'warning', 'danger'], description: 'Couleur de la note (danger colore aussi le nombre).' },
    },
};

export const Defaut = {};

export const AvecNote = {
    args: { label: 'Exemplaires disponibles', value: 17, hint: 'sur 20', tone: 'success' },
};

export const Alerte = {
    args: { label: 'En retard', value: 2, hint: 'à relancer', tone: 'danger' },
};
