import Button from '../../atoms/Button/Button.jsx';
import { emptyStateDefaults } from './EmptyState.defaults';
import './EmptyState.css';

export default function EmptyState (props){
    const {title,message,actionLabel,onAction,customClassName} = {
        ...emptyStateDefaults,
        ...props
    };

    return (
        <div className={`empty-state ${customClassName}`}>
            <p className="empty-state__title">{title}</p>
            {message && <p className="empty-state__message">{message}</p>}
            {/* The button only appears when we give it a label */}
            {actionLabel && <Button label={actionLabel} variant="ghost" onClick={onAction} />}
        </div>
    );
}
