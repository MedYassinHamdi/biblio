import Button from '../../atoms/Button/Button.jsx';
import { pageHeaderDefaults } from './PageHeader.defaults';
import './PageHeader.css';

export default function PageHeader (props){
    const {title,description,actions,children,customClassName} = {
        ...pageHeaderDefaults,
        ...props
    };

    return (
        <header className={`page-header ${customClassName}`}>
            <div className="page-header__text">
                <h1 className="page-header__title">{title}</h1>
                {description && <p className="page-header__description">{description}</p>}
                {/* children = anything extra under the title (ex: the clock) */}
                {children}
            </div>

            {/* One Button per item of the "actions" array */}
            {actions.length > 0 && (
                <div className="page-header__actions">
                    {actions.map((action) => (
                        <Button
                            key={action.label}
                            label={action.label}
                            variant={action.variant ?? 'primary'}
                            onClick={action.onClick}
                        />
                    ))}
                </div>
            )}
        </header>
    );
}
