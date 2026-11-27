export const navBarDefaults = {
    customClassName: '',
    logoText: 'Biblio',
    links: [
        { label: 'Tableau de bord', href: '#accueil' },
        { label: 'Livres', href: '#livres' },
        { label: 'Emprunts', href: '#emprunts' },
    ],
    activeLink: '#accueil',
    user: null,
    onNavigate: null,
    onLogin: () => {},
    onLogout: () => {},
}
