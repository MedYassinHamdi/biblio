import { createSlice } from '@reduxjs/toolkit';

// The logged-in librarian. null = nobody is logged in
const initialState = {
    user: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        // action.payload = { name, email }
        login: (state, action) => {
            state.user = action.payload;
        },
        logout: (state) => {
            state.user = null;
        },
    },
});

export const { login, logout } = authSlice.actions;

// Selector: a small function that reads one piece of the store
export const selectUser = (state) => state.auth.user;

export default authSlice.reducer;
