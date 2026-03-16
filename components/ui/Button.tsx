import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    icon?: React.ReactNode;
    type?: 'button' | 'submit' | 'reset';
    BackgroundColor?: string;
    isLoading?: boolean;
    children: React.ReactNode;
}

const Button = ({
    size = 'md',
    icon,
    children,
    className = '',
    type = 'button',
    isLoading = false,
    disabled,
    ...props
}: ButtonProps) => {
    const sizeClasses = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-5 py-2.5 text-base',
        lg: 'px-8 py-3.5 text-lg',
    };

    return (
        <button className={`${className} ${sizeClasses[size]} inline-flex items-center justify-center
        font-semibold
        border-2
        rounded-lg
        cursor-pointer
        transition-all duration-150
        whitespace-nowrap
        text-[#FFFFFF]
        border-transparent
        hover:opacity-80
        bg-[#0A0A0A] ${isLoading ? 'opacity-70 cursor-wait' : ''}`} {...props} type={type} disabled={disabled || isLoading} >
            {isLoading && (
                <span className="mr-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                </span>
            )}
            {!isLoading && icon && <span className="mr-2">{icon}</span>}
            {children}
        </button>
    );
}

export default Button;
