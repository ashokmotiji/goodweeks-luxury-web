import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'register' | 'custom';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    icon?: React.ReactNode;
    type?: 'button' | 'submit' | 'reset';
    BackgroundColor?: string;
    children: React.ReactNode;
}

const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-[0.9375rem]',
    lg: 'px-8 py-3.5 text-base',
} as const;


export default function Button({
    variant = 'primary',
    size = 'md',
    href,
    icon,
    children,
    className = '',
    type = 'button',
    BackgroundColor = '#0A0A0A',
    ...props
}: ButtonProps) {
    const inlineStyles = { backgroundColor: BackgroundColor };

    const classes = `
        inline-flex items-center justify-center
        font-semibold
        border-2
        rounded-full
        cursor-pointer
        transition-all duration-150
        whitespace-nowrap
        text-white
        border-transparent
        hover:opacity-80
        ${sizeClasses[size]}
        ${className}
        `.trim();

    if (href) {
        return (
            <a href={href} className={classes} style={inlineStyles}>
                {icon && <span className="mr-2">{icon}</span>}
                {children}
            </a>
        );
    }

    return (
        <button className={classes} {...props} type={type} style={inlineStyles}>
            {icon && <span className="mr-2">{icon}</span>}
            {children}
        </button>
    );
}
