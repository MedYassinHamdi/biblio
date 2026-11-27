import Label from '../../atoms/Label/Label.jsx';
import Input from '../../atoms/Input/Input.jsx';
import Button from '../../atoms/Button/Button.jsx';
import { searchBarDefaults } from './SearchBar.defaults';
import './SearchBar.css';

export default function SearchBar (props){
    const {id,label,placeholder,value,clearLabel,onChange,onClear,customClassName} = {
        ...searchBarDefaults,
        ...props
    };

    const handleClear = () => {
        console.log('[SearchBar] cleared');
        onClear();
    };

    return (
        <div role="search" className={`search-bar ${customClassName}`}>
            {/* The label is hidden on screen but still read by screen readers */}
            <Label htmlFor={id} text={label} customClassName="visually-hidden" />
            <Input
                id={id}
                name={id}
                type="search"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                autoComplete="off"
            />
            {/* The "Effacer" button only appears when there is something to clear */}
            {value && <Button label={clearLabel} variant="ghost" onClick={handleClear} />}
        </div>
    );
}
