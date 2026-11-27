import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/es/storage';
import authReducer from './authSlice';
import booksReducer from './booksSlice';
import loansReducer from './loansSlice';

// redux-persist saves these parts of the store automatically,
// so a page refresh keeps the user, the books and the loans
const persistConfig = {
    key: 'biblio',
    storage,
    whitelist: ['auth', 'books', 'loans'],
};

// The whole store: state.auth, state.books, state.loans
const rootReducer = combineReducers({
    auth: authReducer,
    books: booksReducer,
    loans: loansReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // redux-persist's own actions are not plain data: ignore them
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(store);
