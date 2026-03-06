export interface PageSEO {
    title: string;
    description: string;
    keywords?: string[];
    ogImage?: string;
    canonical?: string;
}

export interface PageSection {
    id: string;
    title: string;
    subtitle?: string;
    description?: string;
    image?: string;
    items?: PageSectionItem[];
}

export interface PageSectionItem {
    id: string;
    title: string;
    description?: string;
    image?: string;
    link?: string;
}

export interface PageData {
    seo: PageSEO;
    sections: PageSection[];
}

export interface LocationData {
    country: string;
    state: string;
    city: string;
    lat?: number;
    lng?: number;
    description: string;
    hotelCode?: string;
}

export interface SearchBarProps {
    placeholder?: string;
    label?: string;
    className?: string;
    inputClassName?: string;
    suggestionsClassName?: string;
    onLocationSelect?: (location: LocationData) => void;
    onInputChange?: (value: string) => void;
    disabled?: boolean;
    showIcon?: boolean;
    iconPosition?: 'left' | 'right';
    apiKey?: string;
}
