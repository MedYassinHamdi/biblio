import Badge from '../components/atoms/Badge/Badge.jsx';

// Everything that describes a book in the UI.
// Add a category, a column or a field here and the pages follow.

export const bookCategories = ['Roman', 'Jeunesse', 'Informatique', 'Histoire', 'Sciences', 'Poésie'];

// Fields of the "Ajouter / Modifier un livre" form (read by DynamicForm)
export const bookFormFields = [
    { name: 'title', label: 'Titre', type: 'text', placeholder: "Ex : L'Étranger", required: true, width: 'full' },
    { name: 'author', label: 'Auteur', type: 'text', placeholder: 'Ex : Albert Camus', required: true },
    {
        name: 'category',
        label: 'Catégorie',
        type: 'select',
        placeholder: 'Choisir une catégorie',
        required: true,
        options: bookCategories.map((category) => ({ value: category, label: category })),
    },
    { name: 'year', label: 'Année de publication', type: 'number', placeholder: 'Ex : 1942', min: 1000 },
    { name: 'copies', label: "Nombre d'exemplaires", type: 'number', placeholder: 'Ex : 3', required: true, min: 1 },
];

// Green badge "2 sur 3" or red badge "Aucun exemplaire"
export function renderAvailability(available, copies) {
    if (available > 0) {
        return <Badge label={`${available} sur ${copies}`} tone="success" />;
    }
    return <Badge label="Aucun exemplaire" tone="danger" />;
}

// Columns of the books table (read by DataTable).
// Rows must contain "available" (computed by the page from the loans).
export const bookColumns = [
    { key: 'title', label: 'Titre' },
    { key: 'author', label: 'Auteur' },
    { key: 'category', label: 'Catégorie' },
    { key: 'year', label: 'Année' },
    {
        key: 'available',
        label: 'Disponibilité',
        render: (row) => renderAvailability(row.available, row.copies),
    },
];
