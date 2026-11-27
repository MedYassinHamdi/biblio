import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Avatar from '../../atoms/Avatar/Avatar.jsx';
import Spinner from '../../atoms/Spinner/Spinner.jsx';
import EmptyState from '../../molecules/EmptyState/EmptyState.jsx';
import PageHeader from '../../organisms/PageHeader/PageHeader.jsx';
import DataTable from '../../organisms/DataTable/DataTable.jsx';
import { selectLoans } from '../../../store/loansSlice';
import { appConfig } from '../../../config/appConfig';
import { useDocumentTitle } from '../../../hooks/useDocumentTitle';
import './MembersPage.css';

const memberColumns = [
    {
        key: 'name',
        label: 'Nom',
        render: (row) => (
            <span className="member-name">
                <Avatar name={row.name} size="small" />
                {row.name}
            </span>
        ),
    },
    { key: 'email', label: 'Email' },
    { key: 'city', label: 'Ville' },
    { key: 'activeLoans', label: 'Emprunts en cours' },
];

export default function MembersPage() {
    const loans = useSelector(selectLoans);

    const [members, setMembers] = useState([]);
    const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
    const [reloadCount, setReloadCount] = useState(0);

    useDocumentTitle('Membres');

    // LIFECYCLE: runs on mount, and again each time reloadCount changes ("Réessayer")
    useEffect(() => {
        console.log('[MembersPage] fetching members…');
        // AbortController lets us cancel the request if the page closes first
        const controller = new AbortController();

        fetch(`${appConfig.apiUrl}/utilisateur`, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                console.log('[MembersPage] received', data.length, 'members');
                setMembers(data);
                setStatus('success');
            })
            .catch((error) => {
                if (error.name === 'AbortError') {
                    return; // cancelled on purpose: not an error
                }
                console.log('[MembersPage] fetch failed:', error.message);
                setStatus('error');
            });

        // Cleanup (unmount, or before the next fetch): cancel the request
        return () => {
            console.log('[MembersPage] cleanup: cancel the request');
            controller.abort();
        };
    }, [reloadCount]);

    const handleRetry = () => {
        setStatus('loading');
        setReloadCount((count) => count + 1); // changing the dependency runs the effect again
    };

    // Add the number of books each member has right now
    const rows = members.map((member) => ({
        ...member,
        activeLoans: loans.filter((loan) => loan.memberName === member.name && !loan.returnDate).length,
    }));

    return (
        <>
            <PageHeader
                title="Membres"
                description="Les lecteurs inscrits, chargés depuis l'API."
                actions={status === 'success' ? [{ label: 'Actualiser', variant: 'ghost', onClick: handleRetry }] : []}
            />

            {status === 'loading' && <Spinner label="Chargement des membres…" />}

            {status === 'error' && (
                <EmptyState
                    title="Impossible de charger les membres"
                    message="Le serveur de démonstration ne répond pas. Lancez « npm run start:mock » puis réessayez."
                    actionLabel="Réessayer"
                    onAction={handleRetry}
                />
            )}

            {status === 'success' && (
                <DataTable
                    caption="Liste des membres"
                    columns={memberColumns}
                    rows={rows}
                    emptyTitle="Aucun membre inscrit"
                    emptyMessage="L'API n'a renvoyé aucun lecteur."
                />
            )}
        </>
    );
}
