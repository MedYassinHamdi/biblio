import Badge from '../components/atoms/Badge/Badge.jsx';
import { formatDate } from '../utils/date';

// Everything that describes a loan in the UI

// Text + Badge color for each loan status
export const loanStatusLabels = {
    active: { label: 'En cours', tone: 'warning' },
    late: { label: 'En retard', tone: 'danger' },
    returned: { label: 'Rendu', tone: 'neutral' },
};

// Columns of every loans table (rows come from buildLoanRows)
export const loanColumns = [
    { key: 'bookTitle', label: 'Livre' },
    { key: 'memberName', label: 'Lecteur' },
    { key: 'loanDate', label: 'Emprunté le', render: (row) => formatDate(row.loanDate) },
    { key: 'dueDate', label: 'À rendre le', render: (row) => formatDate(row.dueDate) },
    {
        key: 'status',
        label: 'Statut',
        render: (row) => (
            <Badge label={loanStatusLabels[row.status].label} tone={loanStatusLabels[row.status].tone} />
        ),
    },
];

// Choices of the status filter on the Emprunts page
export const loanFilterOptions = [
    { value: 'all', label: 'Tous les emprunts' },
    { value: 'active', label: 'En cours' },
    { value: 'late', label: 'En retard' },
    { value: 'returned', label: 'Rendus' },
];

// Fields of the "Nouvel emprunt" form.
// It is a function because the list of books changes: the page passes it in.
export function getLoanFormFields(bookOptions) {
    return [
        {
            name: 'bookId',
            label: 'Livre',
            type: 'select',
            placeholder: 'Choisir un livre disponible',
            required: true,
            options: bookOptions,
            width: 'full',
        },
        { name: 'memberName', label: 'Lecteur', type: 'text', placeholder: 'Ex : Sara Ben Salah', required: true, width: 'full' },
        { name: 'dueDate', label: 'À rendre le', type: 'date', required: true, width: 'full' },
    ];
}
