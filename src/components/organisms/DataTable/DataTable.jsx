import Button from '../../atoms/Button/Button.jsx';
import EmptyState from '../../molecules/EmptyState/EmptyState.jsx';
import { dataTableDefaults } from './DataTable.defaults';
import './DataTable.css';

export default function DataTable (props){
    const {
        caption,
        columns,
        rows,
        actions,
        emptyTitle,
        emptyMessage,
        emptyActionLabel,
        onEmptyAction,
        customClassName,
    } = {
        ...dataTableDefaults,
        ...props
    };

    // No rows: show an EmptyState instead of an empty table
    if (rows.length === 0) {
        return (
            <EmptyState
                title={emptyTitle}
                message={emptyMessage}
                actionLabel={emptyActionLabel}
                onAction={onEmptyAction}
            />
        );
    }

    const hasActions = actions.length > 0;

    return (
        <div className={`data-table ${customClassName}`}>
            <table className="data-table__table">
                {caption && <caption className="visually-hidden">{caption}</caption>}

                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key} scope="col">{column.label}</th>
                        ))}
                        {hasActions && <th scope="col"><span className="visually-hidden">Actions</span></th>}
                    </tr>
                </thead>

                <tbody>
                    {rows.map((row) => (
                        <tr key={row.id}>
                            {columns.map((column) => (
                                // data-label: used on phones, where each cell shows its column name
                                <td key={column.key} data-label={column.label}>
                                    {/* render = custom display (ex: a Badge). Otherwise: the raw value */}
                                    {column.render ? column.render(row) : row[column.key]}
                                </td>
                            ))}

                            {hasActions && (
                                <td className="data-table__actions-cell">
                                    <div className="data-table__actions">
                                        {actions
                                            // isVisible lets a button appear only on some rows
                                            .filter((action) => !action.isVisible || action.isVisible(row))
                                            .map((action) => (
                                                <Button
                                                    key={action.label}
                                                    label={action.label}
                                                    variant={action.variant ?? 'ghost'}
                                                    size="small"
                                                    onClick={() => action.onClick(row)}
                                                />
                                            ))}
                                    </div>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
