export interface CookieType {
  label: string;
  description: string;
}

export interface PolicySection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  afterBulletsParagraphs?: string[];
  contactEmail?: string;
  cookieTypes?: CookieType[];
  // Privacy policy: bullets nested under each labeled type
  cookieTypeBullets?: Record<string, string[]>;
}

export interface PolicyData {
  header: {
    title: string;
    subtitle: string;
  };
  sections: PolicySection[];
}