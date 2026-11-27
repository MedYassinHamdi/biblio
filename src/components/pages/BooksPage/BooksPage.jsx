import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import SearchBar from '../../molecules/SearchBar/SearchBar.jsx';
import PageHeader from '../../organisms/PageHeader/PageHeader.jsx';
import DataTable from '../../organisms/DataTable/DataTable.jsx';
import ConfirmDialog from '../../organisms/ConfirmDialog/ConfirmDialog.jsx';
import { selectBooks, deleteBook } from '../../../store/booksSlice';
import { selectLoans, countAvailableCopies } from '../../../store/loansSlice';
import { bookColumns } from '../../../config/bookConfig.jsx';
import { useDocumentTitle } from '../../../hooks/useDocumentTitle';

export default function BooksPage() {
    const books = useSelector(selectBooks);
    const loans = useSelector(selectLoans);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Local state: only this page needs it, so no Redux
    const [search, setSearch] = useState('');
    const [bookToDelete, setBookToDelete] = useState(null); // null = dialog closed

    useDocumentTitle('Livres');

    // LIFECYCLE (update): runs after each render where "search" changed
    useEffect(() => {
        console.log('[BooksPage] search is now:', search);
    }, [search]);

    // Keep the books whose title, author or category contains the search text
    const text = search.trim().toLowerCase();
    const rows = books
        .filter((book) => `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(text))
        .map((book) => ({ ...book, available: countAvailableCopies(book, loans) }));

    const handleConfirmDelete = () => {
        console.log('[BooksPage] delete book:', bookToDelete.title);
        dispatch(deleteBook(bookToDelete.id));
        setBookToDelete(null);
    };

    return (
        <>
            <PageHeader
                title="Livres"
                description={`${books.length} titres au catalogue.`}
                actions={[{ label: 'Ajouter un livre', onClick: () => navigate('/livres/nouveau') }]}
            />

            <div className="page-toolbar">
                <SearchBar
                    id="book-search"
                    label="Rechercher un livre"
                    placeholder="Titre, auteur ou catégorie…"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    onClear={() => setSearch('')}
                />
            </div>

            <DataTable
                caption="Catalogue des livres"
                columns={bookColumns}
                rows={rows}
                actions={[
                    { label: 'Voir', onClick: (row) => navigate(`/livres/${row.id}`) },
                    { label: 'Modifier', onClick: (row) => navigate(`/livres/${row.id}/modifier`) },
                    {
                        label: 'Supprimer',
                        variant: 'danger',
                        onClick: (row) => setBookToDelete(row),
                        // A book can only be deleted when every copy is back on the shelf
                        isVisible: (row) => row.available === row.copies,
                    },
                ]}
                emptyTitle={search ? 'Aucun livre trouvé' : 'Le catalogue est vide'}
                emptyMessage={search ? 'Essayez un autre titre, auteur ou catégorie.' : 'Ajoutez un premier livre pour commencer.'}
                emptyActionLabel={search ? 'Effacer la recherche' : 'Ajouter un livre'}
                onEmptyAction={search ? () => setSearch('') : () => navigate('/livres/nouveau')}
            />

            <ConfirmDialog
                isOpen={bookToDelete !== null}
                title="Supprimer ce livre ?"
                message={bookToDelete ? `« ${bookToDelete.title} » sera retiré du catalogue. Cette action est définitive.` : ''}
                confirmLabel="Supprimer"
                onConfirm={handleConfirmDelete}
                onCancel={() => setBookToDelete(null)}
            />
        </>
    );
}
