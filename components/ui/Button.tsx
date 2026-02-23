import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    children: React.ReactNode;
}

const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-[0.9375rem]',
    lg: 'px-8 py-3.5 text-base',
} as const;

const variantClasses = {
    primary:
        'bg-primary text-white border-primary hover:bg-primary-dark hover:border-primary-dark hover:-translate-y-0.5 hover:shadow-card',
    secondary:
        'bg-secondary text-white border-secondary hover:bg-slate-800 hover:-translate-y-0.5 hover:shadow-card',
    outline:
        'bg-transparent text-primary border-primary hover:bg-primary hover:text-white hover:-translate-y-0.5',
} as const;

export default function Button({
    variant = 'primary',
    size = 'md',
    href,
    children,
    className = '',
    ...props
}: ButtonProps) {
    const classes = `inline-flex items-center justify-center font-semibold border-2 rounded-xl cursor-pointer transition-all duration-150 whitespace-nowrap ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim();

    if (href) {
        return (
            <a href={href} className={classes}>
                {children}
            </a>
        );
    }

    return (
        <button className={classes} {...props}>
            {children}
        </button>
    );
}
