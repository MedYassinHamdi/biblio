import { createSlice } from '@reduxjs/toolkit';
import { today } from '../utils/date';

// Sample loans (returnDate: null = the book is still out)
const initialState = {
    items: [
        { id: 'l1', bookId: '1', memberName: 'Mohamed Ali', loanDate: '2026-11-02', dueDate: '2026-11-16', returnDate: null },
        { id: 'l2', bookId: '5', memberName: 'Sara Ben Salah', loanDate: '2026-11-20', dueDate: '2026-12-04', returnDate: null },
        { id: 'l3', bookId: '2', memberName: 'Amine Trabelsi', loanDate: '2026-10-10', dueDate: '2026-10-24', returnDate: '2026-10-22' },
        { id: 'l4', bookId: '2', memberName: 'Sara Ben Salah', loanDate: '2026-11-18', dueDate: '2026-12-02', returnDate: null },
    ],
};

const loansSlice = createSlice({
    name: 'loans',
    initialState,
    reducers: {
        // action.payload = { id, bookId, memberName, loanDate, dueDate }
        addLoan: (state, action) => {
            state.items.push({ ...action.payload, returnDate: null });
        },
        // action.payload = the id of the loan
        returnLoan: (state, action) => {
            const loan = state.items.find((item) => item.id === action.payload);
            if (loan) {
                loan.returnDate = today();
            }
        },
    },
});

export const { addLoan, returnLoan } = loansSlice.actions;

// 'returned', 'late' or 'active'
export function getLoanStatus(loan) {
    if (loan.returnDate) {
        return 'returned';
    }
    if (loan.dueDate < today()) {
        return 'late';
    }
    return 'active';
}

export const selectLoans = (state) => state.loans.items;

// Loans ready for a table: adds the book title and the status, newest first
export function buildLoanRows(loans, books) {
    return loans
        .map((loan) => {
            const book = books.find((item) => item.id === loan.bookId);
            return {
                ...loan,
                bookTitle: book ? book.title : 'Livre supprimé',
                status: getLoanStatus(loan),
            };
        })
        .sort((a, b) => b.loanDate.localeCompare(a.loanDate));
}

// How many copies of a book are on the shelf right now
export function countAvailableCopies(book, loans) {
    const booksOut = loans.filter((loan) => loan.bookId === book.id && !loan.returnDate).length;
    return book.copies - booksOut;
}

export default loansSlice.reducer;
