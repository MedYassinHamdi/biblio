import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router';
import SelectField from '../../molecules/SelectField/SelectField.jsx';
import PageHeader from '../../organisms/PageHeader/PageHeader.jsx';
import DataTable from '../../organisms/DataTable/DataTable.jsx';
import DynamicForm from '../../organisms/DynamicForm/DynamicForm.jsx';
import { selectBooks } from '../../../store/booksSlice';
import { selectLoans, addLoan, returnLoan, buildLoanRows, countAvailableCopies } from '../../../store/loansSlice';
import { getLoanFormFields, loanColumns, loanFilterOptions } from '../../../config/loanConfig.jsx';
import { appConfig } from '../../../config/appConfig';
import { today, addDays } from '../../../utils/date';
import { useDocumentTitle } from '../../../hooks/useDocumentTitle';
import './LoansPage.css';

export default function LoansPage() {
    const books = useSelector(selectBooks);
    const loans = useSelector(selectLoans);
    const dispatch = useDispatch();

    // "/emprunts?livre=3" -> the book 3 is already chosen in the form
    const [searchParams, setSearchParams] = useSearchParams();
    const [statusFilter, setStatusFilter] = useState('all');

    useDocumentTitle('Emprunts');

    // Only books with at least one copy on the shelf can be lent
    const bookOptions = books
        .filter((book) => countAvailableCopies(book, loans) > 0)
        .map((book) => ({
            value: book.id,
            label: `${book.title} (${countAvailableCopies(book, loans)} dispo.)`,
        }));

    const initialValues = {
        bookId: searchParams.get('livre') ?? '',
        dueDate: addDays(today(), appConfig.loanDurationDays),
    };

    const rows = buildLoanRows(loans, books).filter(
        (row) => statusFilter === 'all' || row.status === statusFilter
    );

    const handleAddLoan = (values) => {
        console.log('[LoansPage] new loan:', values);
        dispatch(addLoan({
            id: `l${Date.now()}`,
            bookId: values.bookId,
            memberName: values.memberName.trim(),
            loanDate: today(),
            dueDate: values.dueDate,
        }));
        setSearchParams({}); // remove "?livre=..." from the URL
    };

    return (
        <>
            <PageHeader
                title="Emprunts"
                description={`Durée de prêt par défaut : ${appConfig.loanDurationDays} jours.`}
            />

            <div className="loans-layout">
                <section className="panel" aria-labelledby="new-loan-title">
                    <h2 id="new-loan-title" className="page-section__title">Nouvel emprunt</h2>
                    {/* key = number of loans: after each new loan the key changes,
                        so React mounts a fresh, empty form */}
                    <DynamicForm
                        key={loans.length}
                        fields={getLoanFormFields(bookOptions)}
                        initialValues={initialValues}
                        submitLabel="Enregistrer l’emprunt"
                        onSubmit={handleAddLoan}
                    />
                </section>

                <section aria-labelledby="loans-list-title">
                    <div className="loans-layout__toolbar">
                        <h2 id="loans-list-title" className="page-section__title">Tous les emprunts</h2>
                        <SelectField
                            id="loan-filter"
                            name="loanFilter"
                            label="Statut"
                            options={loanFilterOptions}
                            value={statusFilter}
                            onChange={(event) => setStatusFilter(event.target.value)}
                            customClassName="loans-layout__filter"
                        />
                    </div>

                    <DataTable
                        caption="Liste des emprunts"
                        columns={loanColumns}
                        rows={rows}
                        actions={[
                            {
                                label: 'Marquer rendu',
                                onClick: (row) => dispatch(returnLoan(row.id)),
                                isVisible: (row) => row.status !== 'returned',
                            },
                        ]}
                        emptyTitle="Aucun emprunt"
                        emptyMessage="Aucun emprunt ne correspond à ce statut."
                        emptyActionLabel={statusFilter !== 'all' ? 'Voir tous les emprunts' : ''}
                        onEmptyAction={() => setStatusFilter('all')}
                    />
                </section>
            </div>
        </>
    );
}
