import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    icon?: React.ReactNode;
    type?: 'button' | 'submit' | 'reset';
    BackgroundColor?: string;
    children: React.ReactNode;
}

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
