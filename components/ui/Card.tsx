import React from 'react';
import Image from 'next/image';

interface CardProps {
    title: string;
    description?: string;
    image?: string;
    link?: string;
    children?: React.ReactNode;
    className?: string;
}

export default function Card({
    title,
    description,
    image,
    link,
    children,
    className = '',
}: CardProps) {
    const content = (
        <div
            className={`bg-bg border border-border-default rounded-xl overflow-hidden transition-all duration-250 hover:shadow-card-hover hover:-translate-y-1 ${className}`.trim()}
        >
            {image && (
                <div className="w-full overflow-hidden aspect-[16/10]">
                    <Image
                        src={image}
                        alt={title}
                        width={400}
                        height={250}
                        className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                    />
                </div>
            )}
            <div className="p-6">
                <h3 className="text-lg font-bold text-secondary mb-2">{title}</h3>
                {description && (
                    <p className="text-[0.9375rem] leading-[19px] text-muted leading-relaxed">{description}</p>
                )}
                {children}
            </div>
        </div>
    );

    if (link) {
        return (
            <a href={link} className="block no-underline text-inherit group">
                {content}
            </a>
        );
    }

    return <div className="group">{content}</div>;
}
