import { useEffect } from 'react';
import { appConfig } from '../config/appConfig';

// Custom hook: changes the browser tab title, ex "Livres · Biblio".
// A custom hook is just a function whose name starts with "use" and that uses other hooks.
export function useDocumentTitle(title) {
    // LIFECYCLE: runs after mount, and again every time "title" changes (update)
    useEffect(() => {
        document.title = `${title} · ${appConfig.name}`;
    }, [title]);
}
