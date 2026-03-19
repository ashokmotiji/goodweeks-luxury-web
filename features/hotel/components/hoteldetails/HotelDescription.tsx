"use client";

import { useMemo } from "react";

export interface HotelDescriptionProps {
    html: string;
}

const HotelDescription = ({ html }: HotelDescriptionProps) => {
    // Extract only the Hotel Overview section
    const overviewHtml = useMemo(() => {
        // Create a DOM parser to safely parse HTML
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        // Find all paragraph elements
        const paragraphs = doc.querySelectorAll('p');

        for (const p of paragraphs) {
            const text = p.textContent || '';
            // Check if this paragraph contains "Hotel Overview:"
            if (text.includes('Hotel Overview:')) {
                // Get the content after "Hotel Overview:"
                const strongElement = p.querySelector('strong');
                if (strongElement && strongElement.textContent?.includes('Hotel Overview')) {
                    // Extract the text content after the strong element
                    const overviewText = text.replace(/Hotel Overview:\s*/, '').trim();
                    // Return just the text wrapped in a paragraph
                    return `<p>${overviewText}</p>`;
                }
            }
        }

        // Fallback: if no Hotel Overview found, return empty string
        return '';
    }, [html]);

    if (!overviewHtml) {
        return null;
    }

    return (
        <div
            className="prose prose-sm max-w-none text-gray-600 
                        prose-headings:text-gray-900 prose-headings:text-base prose-headings:font-semibold
                        prose-p:mb-3 prose-p:leading-relaxed
                        prose-li:text-gray-600 prose-ul:pl-4"
            dangerouslySetInnerHTML={{ __html: overviewHtml }}
        />
    );
};

export default HotelDescription;
