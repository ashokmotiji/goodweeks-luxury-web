export const NAV_LINKS = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Products', href: '/products' },
    { label: 'Careers', href: '/careers' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'Contact', href: '/contact' },
] as const;

export const DEFAULT_SEO = {
    title: 'Company Name',
    description: 'Welcome to our company website.',
} as const;

export const BREAKPOINTS = {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
    wide: 1280,
} as const;
