import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'register';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
    onClick?: () => void;
}

const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-[0.9375rem]',
    lg: 'px-8 py-3.5 text-base',
} as const;

const variantClasses = {
    primary:
        'bg-[#0A0A0A] text-white border-transparent hover:bg-[#1A1A1A] hover:shadow-card',
    secondary:
        'bg-secondary text-white border-secondary hover:bg-slate-800 hover:shadow-card',
    outline:
        'bg-transparent text-primary border-primary hover:bg-primary hover:text-white',
    register:
        'bg-gray-100 text-black border-transparent hover:bg-gray-200',

} as const;

export default function Button({
    variant = 'primary',
    size = 'md',
    href,
    icon,
    children,
    className = '',
    onClick,
    ...props
}: ButtonProps) {
    const classes = `
        inline-flex items-center justify-center
        font-semibold
        border-2
        rounded-[8px]
        cursor-pointer
        transition-all duration-150
        whitespace-nowrap
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
        `.trim();

    if (href) {
        return (
            <a href={href} className={classes}>
                {icon && <span className="mr-2">{icon}</span>}
                {children}
            </a>
        );
    }

    return (
        <button className={classes} {...props} onClick={onClick}>
            {icon && <span className="mr-2">{icon}</span>}
            {children}
        </button>
    );
}
