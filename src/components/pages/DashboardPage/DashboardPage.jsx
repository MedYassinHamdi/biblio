import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import LiveClock from '../../atoms/LiveClock/LiveClock.jsx';
import PageHeader from '../../organisms/PageHeader/PageHeader.jsx';
import StatsBar from '../../organisms/StatsBar/StatsBar.jsx';
import DataTable from '../../organisms/DataTable/DataTable.jsx';
import { selectUser } from '../../../store/authSlice';
import { selectBooks } from '../../../store/booksSlice';
import { selectLoans, returnLoan, buildLoanRows, countAvailableCopies } from '../../../store/loansSlice';
import { loanColumns } from '../../../config/loanConfig.jsx';
import { useDocumentTitle } from '../../../hooks/useDocumentTitle';

export default function DashboardPage() {
    // Read the data from the Redux store
    const user = useSelector(selectUser);
    const books = useSelector(selectBooks);
    const loans = useSelector(selectLoans);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useDocumentTitle('Tableau de bord');

    // Numbers computed from the store (no extra state needed)
    const loanRows = buildLoanRows(loans, books);
    const lateRows = loanRows.filter((row) => row.status === 'late');
    const activeCount = loanRows.filter((row) => row.status !== 'returned').length;
    const totalCopies = books.reduce((sum, book) => sum + book.copies, 0);
    const availableCopies = books.reduce((sum, book) => sum + countAvailableCopies(book, loans), 0);

    // Each object becomes one number in the StatsBar
    const stats = [
        { label: 'Titres au catalogue', value: books.length },
        { label: 'Exemplaires disponibles', value: availableCopies, hint: `sur ${totalCopies}`, tone: 'success' },
        { label: 'Emprunts en cours', value: activeCount },
        {
            label: 'En retard',
            value: lateRows.length,
            hint: lateRows.length > 0 ? 'à relancer' : 'aucun',
            tone: lateRows.length > 0 ? 'danger' : 'neutral',
        },
    ];

    const returnAction = {
        label: 'Marquer rendu',
        variant: 'ghost',
        onClick: (row) => dispatch(returnLoan(row.id)),
        isVisible: (row) => row.status !== 'returned',
    };

    return (
        <>
            <PageHeader
                title={`Bonjour, ${user.name}`}
                description="Voici l'état de la bibliothèque aujourd'hui."
                actions={[
                    { label: 'Ajouter un livre', variant: 'ghost', onClick: () => navigate('/livres/nouveau') },
                    { label: 'Nouvel emprunt', variant: 'primary', onClick: () => navigate('/emprunts') },
                ]}
            >
                <LiveClock />
            </PageHeader>

            <StatsBar items={stats} />

            <section className="page-section">
                <h2 className="page-section__title">Emprunts en retard</h2>
                <DataTable
                    caption="Emprunts en retard"
                    columns={loanColumns}
                    rows={lateRows}
                    actions={[returnAction]}
                    emptyTitle="Aucun retard"
                    emptyMessage="Tous les livres empruntés sont dans les temps."
                />
            </section>

            <section className="page-section">
                <h2 className="page-section__title">Derniers emprunts</h2>
                <DataTable
                    caption="Derniers emprunts"
                    columns={loanColumns}
                    rows={loanRows.slice(0, 5)}
                    actions={[returnAction]}
                    emptyTitle="Aucun emprunt pour le moment"
                    emptyActionLabel="Créer un emprunt"
                    onEmptyAction={() => navigate('/emprunts')}
                />
            </section>
        </>
    );
}
