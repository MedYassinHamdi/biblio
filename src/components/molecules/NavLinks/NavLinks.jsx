import Link from '../../atoms/Link/Link.jsx';
import { navLinksDefaults } from './NavLinks.defaults';
import './NavLinks.css';

export default function NavLinks (props){
    const {links,activeLink,onNavigate,customClassName} = {
        ...navLinksDefaults,
        ...props
    };

    // With onNavigate (React Router): change page without reloading.
    // Without it: the browser follows the href normally.
    const handleClick = (event, href) => {
        console.log('[NavLinks] clicked:', href);
        if (onNavigate) {
            event.preventDefault();
            onNavigate(href);
        }
    };

    // No links = nothing to show
    if (links.length === 0) {
        return null;
    }

    return (
        <nav aria-label="Navigation principale" className={`nav-links ${customClassName}`}>
            <ul className="nav-links__list">
                {links.map((link) => (
                    <li key={link.href}>
                        <Link
                            label={link.label}
                            href={link.href}
                            isActive={link.href === activeLink}
                            onClick={(event) => handleClick(event, link.href)}
                        />
                    </li>
                ))}
            </ul>
        </nav>
    );
}
