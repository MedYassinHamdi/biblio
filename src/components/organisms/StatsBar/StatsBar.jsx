import StatItem from '../../molecules/StatItem/StatItem.jsx';
import { statsBarDefaults } from './StatsBar.defaults';
import './StatsBar.css';

export default function StatsBar (props){
    const {items,customClassName} = {
        ...statsBarDefaults,
        ...props
    };

    return (
        <dl className={`stats-bar ${customClassName}`}>
            {items.map((item) => (
                <StatItem
                    key={item.label}
                    label={item.label}
                    value={item.value}
                    hint={item.hint}
                    tone={item.tone}
                />
            ))}
        </dl>
    );
}
