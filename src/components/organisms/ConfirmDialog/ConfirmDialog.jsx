import { useEffect, useId, useRef } from 'react';
import Button from '../../atoms/Button/Button.jsx';
import { confirmDialogDefaults } from './ConfirmDialog.defaults';
import './ConfirmDialog.css';

export default function ConfirmDialog (props){
    const {isOpen,title,message,confirmLabel,confirmVariant,cancelLabel,onConfirm,onCancel,customClassName} = {
        ...confirmDialogDefaults,
        ...props
    };

    // useRef gives direct access to the real <dialog> HTML element
    const dialogRef = useRef(null);
    const titleId = useId();

    // LIFECYCLE (update): runs every time "isOpen" changes
    useEffect(() => {
        const dialog = dialogRef.current;

        if (isOpen && !dialog.open) {
            console.log('[ConfirmDialog] open');
            dialog.showModal(); // native browser modal: dark backdrop + focus trapped inside
        }
        if (!isOpen && dialog.open) {
            console.log('[ConfirmDialog] close');
            dialog.close();
        }
    }, [isOpen]);

    // The Escape key fires "cancel": we let the parent decide instead of closing alone
    const handleEscape = (event) => {
        event.preventDefault();
        onCancel();
    };

    return (
        <dialog
            ref={dialogRef}
            onCancel={handleEscape}
            aria-labelledby={titleId}
            className={`confirm-dialog ${customClassName}`}
        >
            <h2 id={titleId} className="confirm-dialog__title">{title}</h2>
            {message && <p className="confirm-dialog__message">{message}</p>}

            <div className="confirm-dialog__actions">
                <Button label={cancelLabel} variant="ghost" onClick={onCancel} />
                <Button label={confirmLabel} variant={confirmVariant} onClick={onConfirm} />
            </div>
        </dialog>
    );
}
