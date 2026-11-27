export const dynamicFormDefaults = {
    customClassName: '',
    // Fields: [{ name, label, type, placeholder, required, min, options, width }]
    fields: [],
    // Starting values: { fieldName: value }
    initialValues: {},
    submitLabel: 'Enregistrer',
    cancelLabel: 'Annuler',
    resetOnSubmit: false,
    onSubmit: () => {},
    // null = no "Annuler" button
    onCancel: null,
}
