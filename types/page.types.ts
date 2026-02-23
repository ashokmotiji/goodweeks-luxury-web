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
