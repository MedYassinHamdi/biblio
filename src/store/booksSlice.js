import { createSlice } from '@reduxjs/toolkit';

// Sample data to start with (written by hand, not from a real database)
const initialState = {
    items: [
        { id: '1', title: "L'Étranger", author: 'Albert Camus', category: 'Roman', year: 1942, copies: 3 },
        { id: '2', title: 'Le Petit Prince', author: 'Antoine de Saint-Exupéry', category: 'Jeunesse', year: 1943, copies: 4 },
        { id: '3', title: 'Les Misérables', author: 'Victor Hugo', category: 'Roman', year: 1862, copies: 2 },
        { id: '4', title: 'Germinal', author: 'Émile Zola', category: 'Roman', year: 1885, copies: 2 },
        { id: '5', title: 'Clean Code', author: 'Robert C. Martin', category: 'Informatique', year: 2008, copies: 3 },
        { id: '6', title: 'Sapiens', author: 'Yuval Noah Harari', category: 'Histoire', year: 2011, copies: 2 },
        { id: '7', title: "L'Alchimiste", author: 'Paulo Coelho', category: 'Roman', year: 1988, copies: 3 },
        { id: '8', title: 'Une brève histoire du temps', author: 'Stephen Hawking', category: 'Sciences', year: 1988, copies: 1 },
    ],
};

const booksSlice = createSlice({
    name: 'books',
    initialState,
    reducers: {
        // action.payload = the new book (with its id)
        addBook: (state, action) => {
            state.items.push(action.payload);
        },
        // action.payload = the book with its new values (same id)
        updateBook: (state, action) => {
            const index = state.items.findIndex((book) => book.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },
        // action.payload = the id of the book to remove
        deleteBook: (state, action) => {
            state.items = state.items.filter((book) => book.id !== action.payload);
        },
    },
});

export const { addBook, updateBook, deleteBook } = booksSlice.actions;

export const selectBooks = (state) => state.books.items;
export const selectBookById = (state, id) => state.books.items.find((book) => book.id === id);

export default booksSlice.reducer;
