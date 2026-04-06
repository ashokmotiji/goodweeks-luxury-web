import React from 'react';

interface ContainerProps {
    children: React.ReactNode;
    className?: string;
    narrow?: boolean;
}

export default function Container({ children, className = '', narrow = false }: ContainerProps) {
    return (
        <div
            className={`w-full mx-auto px-6 ${narrow ? 'max-w-[800px]' : 'max-w-[1200px]'} ${className}`.trim()}
        >
            {children}
        </div>
    );
}
