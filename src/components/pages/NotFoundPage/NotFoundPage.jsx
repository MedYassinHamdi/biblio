import { useNavigate } from 'react-router';
import EmptyState from '../../molecules/EmptyState/EmptyState.jsx';
import { useDocumentTitle } from '../../../hooks/useDocumentTitle';
import './NotFoundPage.css';

export default function NotFoundPage() {
    const navigate = useNavigate();
    useDocumentTitle('Page introuvable');

    return (
        <div className="not-found-page">
            <EmptyState
                title="Page introuvable (404)"
                message="L'adresse demandée n'existe pas. Vérifiez le lien ou revenez à l'accueil."
                actionLabel="Retour au tableau de bord"
                onAction={() => navigate('/')}
            />
        </div>
    );
}
