import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router';
import EmptyState from '../../molecules/EmptyState/EmptyState.jsx';
import PageHeader from '../../organisms/PageHeader/PageHeader.jsx';
import DataTable from '../../organisms/DataTable/DataTable.jsx';
import ConfirmDialog from '../../organisms/ConfirmDialog/ConfirmDialog.jsx';
import { selectBookById, deleteBook } from '../../../store/booksSlice';
import { selectLoans, returnLoan, buildLoanRows, countAvailableCopies } from '../../../store/loansSlice';
import { renderAvailability } from '../../../config/bookConfig.jsx';
import { loanColumns } from '../../../config/loanConfig.jsx';
import { useDocumentTitle } from '../../../hooks/useDocumentTitle';
import './BookDetailsPage.css';

export default function BookDetailsPage() {
    // "/livres/3" -> id = "3"
    const { id } = useParams();
    const book = useSelector((state) => selectBookById(state, id));
    const loans = useSelector(selectLoans);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);

    useDocumentTitle(book ? book.title : 'Livre introuvable');

    // Wrong id in the URL (or book deleted)
    if (!book) {
        return (
            <EmptyState
                title="Livre introuvable"
                message="Ce livre n'existe pas ou a été supprimé."
                actionLabel="Retour aux livres"
                onAction={() => navigate('/livres')}
            />
        );
    }

    const available = countAvailableCopies(book, loans);
    const canDelete = available === book.copies;
    // History of this book only. No "Livre" column: we already know which book it is
    const historyRows = buildLoanRows(loans.filter((loan) => loan.bookId === book.id), [book]);
    const historyColumns = loanColumns.filter((column) => column.key !== 'bookTitle');

    // The "Supprimer" button only exists when no copy is out
    const headerActions = [
        { label: 'Modifier', variant: 'ghost', onClick: () => navigate(`/livres/${book.id}/modifier`) },
        { label: 'Prêter', variant: 'primary', onClick: () => navigate(`/emprunts?livre=${book.id}`) },
    ];
    if (canDelete) {
        headerActions.unshift({ label: 'Supprimer', variant: 'danger', onClick: () => setIsDeleteOpen(true) });
    }

    const handleConfirmDelete = () => {
        console.log('[BookDetailsPage] delete book:', book.title);
        dispatch(deleteBook(book.id));
        navigate('/livres');
    };

    return (
        <>
            <PageHeader title={book.title} description={book.author} actions={headerActions} />

            <dl className="book-details">
                <div className="book-details__item">
                    <dt>Catégorie</dt>
                    <dd>{book.category}</dd>
                </div>
                <div className="book-details__item">
                    <dt>Année</dt>
                    <dd>{book.year || 'Non renseignée'}</dd>
                </div>
                <div className="book-details__item">
                    <dt>Exemplaires</dt>
                    <dd>{book.copies}</dd>
                </div>
                <div className="book-details__item">
                    <dt>Disponibilité</dt>
                    <dd>{renderAvailability(available, book.copies)}</dd>
                </div>
            </dl>

            <section className="page-section">
                <h2 className="page-section__title">Historique des emprunts</h2>
                <DataTable
                    caption={`Historique des emprunts de ${book.title}`}
                    columns={historyColumns}
                    rows={historyRows}
                    actions={[
                        {
                            label: 'Marquer rendu',
                            onClick: (row) => dispatch(returnLoan(row.id)),
                            isVisible: (row) => row.status !== 'returned',
                        },
                    ]}
                    emptyTitle="Jamais emprunté"
                    emptyMessage="Ce livre n'a encore été prêté à personne."
                    emptyActionLabel="Prêter ce livre"
                    onEmptyAction={() => navigate(`/emprunts?livre=${book.id}`)}
                />
            </section>

            <ConfirmDialog
                isOpen={isDeleteOpen}
                title="Supprimer ce livre ?"
                message={`« ${book.title} » sera retiré du catalogue. Cette action est définitive.`}
                confirmLabel="Supprimer"
                onConfirm={handleConfirmDelete}
                onCancel={() => setIsDeleteOpen(false)}
            />
        </>
    );
}
