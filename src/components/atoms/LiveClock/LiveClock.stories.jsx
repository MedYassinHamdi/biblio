import LiveClock from './LiveClock.jsx';

export default {
    title: 'Atomes/LiveClock',
    component: LiveClock,
    tags: ['autodocs'],
    args: {
        customClassName: '',
        showSeconds: false,
    },
    argTypes: {
        customClassName: { control: 'text', description: 'Classe CSS supplémentaire.' },
        showSeconds: { control: 'boolean', description: 'Affiche aussi les secondes (on voit le minuteur tourner).' },
    },
};

export const Defaut = {};

export const AvecSecondes = {
    args: { showSeconds: true },
};
