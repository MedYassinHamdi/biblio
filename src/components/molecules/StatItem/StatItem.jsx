import Badge from '../../atoms/Badge/Badge.jsx';
import { statItemDefaults } from './StatItem.defaults';
import './StatItem.css';

export default function StatItem (props){
    const {label,value,hint,tone,customClassName} = {
        ...statItemDefaults,
        ...props
    };

    return (
        <div className={`stat-item stat-item--${tone} ${customClassName}`}>
            <dt className="stat-item__label">{label}</dt>
            <dd className="stat-item__value">{value}</dd>
            {/* Small colored note under the number, only if we have one */}
            {hint && (
                <dd className="stat-item__hint">
                    <Badge label={hint} tone={tone} />
                </dd>
            )}
        </div>
    );
}
