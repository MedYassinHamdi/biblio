import { avatarDefaults } from './Avatar.defaults';
import './Avatar.css';

// "YassinYassmynIslem" -> "Y"  /  "Yassin Islem" -> "YI"
function getInitials (name){
    return name
        .split(' ')
        .filter(Boolean)
        .map((word) => word[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
}

export default function Avatar (props){
    const {name,imageUrl,size,customClassName, ...rest} = {
        ...avatarDefaults,
        ...props
    };

    console.log('[Avatar] render:', name, imageUrl ? '(image)' : '(initials)');

    const className = `atomic-avatar atomic-avatar--${size} ${customClassName}`;

    // With a picture: show it. Without one: show the initials.
    if (imageUrl) {
        return <img {...rest} src={imageUrl} alt={name} className={className} />;
    }

    return (
        <span {...rest} role="img" aria-label={name} className={className}>
            {getInitials(name)}
        </span>
    );
}
