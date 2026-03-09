import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'register';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
    onClick?: () => void;
    loading?: boolean;
}

const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-[0.9375rem]',
    lg: 'px-8 py-3.5 text-base',
} as const;

const variantClasses = {
    primary:
        'bg-[#0A0A0A] text-white border-transparent hover:bg-[#1A1A1A] hover:shadow-card disabled:bg-gray-400',
    secondary:
        'bg-secondary text-white border-secondary hover:bg-slate-800 hover:shadow-card disabled:bg-gray-300',
    outline:
        'bg-transparent text-primary border-primary hover:bg-primary hover:text-white disabled:opacity-50',
    register:
        'bg-gray-100 text-black border-transparent hover:bg-gray-200 disabled:opacity-50',

} as const;

export default function Button({
    variant = 'primary',
    size = 'md',
    href,
    icon,
    children,
    className = '',
    onClick,
    loading = false,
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
        ${(props.disabled || loading) ? 'cursor-not-allowed' : ''}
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
        <button className={classes} {...props} onClick={onClick} disabled={props.disabled || loading}>
            {loading && (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            )}
            {!loading && icon && <span className="mr-2">{icon}</span>}
            {children}
        </button>
    );
}

