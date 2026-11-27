export const dataTableDefaults = {
    customClassName: '',
    caption: '',
    // Columns: [{ key, label, render? }]
    columns: [],
    // Rows: objects with an "id" + one value per column key
    rows: [],
    // Buttons on each row: [{ label, variant, onClick(row), isVisible?(row) }]
    actions: [],
    emptyTitle: 'Aucune donnée',
    emptyMessage: '',
    emptyActionLabel: '',
    onEmptyAction: () => {},
}
