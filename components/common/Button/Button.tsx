import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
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


const Button = ({
    size = 'md',
    icon,
    children,
    className = '',
    type = 'button',
    ...props
}: ButtonProps) => {

    return (
        <button className={`${className} inline-flex items-center justify-center
        font-semibold
        border-2
        rounded-lg
        cursor-pointer
        transition-all duration-150
        whitespace-nowrap
        text-[#FFFFFF]
        border-transparent
        hover:opacity-80
        bg-[#0A0A0A]`} {...props} type={type} >
            {icon && <span className="mr-2">{icon}</span>}
            {children}
        </button>
    );
}

export default Button;