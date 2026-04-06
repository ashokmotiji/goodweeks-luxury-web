import React from 'react';

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
    background?: 'default' | 'alt' | 'dark';
}

const bgClasses = {
    default: 'bg-bg',
    alt: 'bg-bg-alt',
    dark: 'bg-bg-dark text-inverse',
} as const;

export default function Section({
    children,
    className = '',
    id,
    background = 'default',
}: SectionProps) {
    return (
        <section
            id={id}
            className={`py-16 md:py-24 ${bgClasses[background]} ${className}`.trim()}
        >
            {children}
        </section>
    );
}
