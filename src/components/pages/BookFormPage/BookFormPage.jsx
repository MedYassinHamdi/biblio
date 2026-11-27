import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router';
import EmptyState from '../../molecules/EmptyState/EmptyState.jsx';
import PageHeader from '../../organisms/PageHeader/PageHeader.jsx';
import DynamicForm from '../../organisms/DynamicForm/DynamicForm.jsx';
import { selectBookById, addBook, updateBook } from '../../../store/booksSlice';
import { bookFormFields } from '../../../config/bookConfig.jsx';
import { useDocumentTitle } from '../../../hooks/useDocumentTitle';

// One page for two routes:
//   /livres/nouveau       -> no id   -> add a book
//   /livres/:id/modifier  -> with id -> edit that book
export default function BookFormPage() {
    const { id } = useParams();
    const book = useSelector((state) => selectBookById(state, id));
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const isEdit = id !== undefined;
    useDocumentTitle(isEdit ? 'Modifier un livre' : 'Ajouter un livre');

    if (isEdit && !book) {
        return (
            <EmptyState
                title="Livre introuvable"
                message="Impossible de modifier un livre qui n'existe pas."
                actionLabel="Retour aux livres"
                onAction={() => navigate('/livres')}
            />
        );
    }

    const handleSubmit = (values) => {
        if (isEdit) {
            console.log('[BookFormPage] update book:', values.title);
            dispatch(updateBook({ ...values, id }));
            navigate(`/livres/${id}`);
        } else {
            const newId = Date.now().toString(); // simple unique id
            console.log('[BookFormPage] add book:', values.title);
            dispatch(addBook({ ...values, id: newId }));
            navigate(`/livres/${newId}`);
        }
    };

    return (
        <>
            <PageHeader
                title={isEdit ? 'Modifier le livre' : 'Ajouter un livre'}
                description={isEdit ? book.title : 'Les champs marqués d’une étoile sont obligatoires.'}
            />

            <div className="panel panel--narrow">
                {/* key: going from "edit" to "add" gives a new key, so React
                    unmounts the old form and mounts a fresh empty one */}
                <DynamicForm
                    key={id ?? 'new'}
                    fields={bookFormFields}
                    initialValues={book ?? {}}
                    submitLabel={isEdit ? 'Enregistrer les modifications' : 'Ajouter le livre'}
                    onSubmit={handleSubmit}
                    onCancel={() => navigate(-1)}
                />
            </div>
        </>
    );
}
