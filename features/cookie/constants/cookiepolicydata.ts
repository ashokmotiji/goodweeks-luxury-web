import { PolicyData } from "../types/policy.types";

export const cookieData: PolicyData = {
  header: {
    title: "Cookie Policy",
    subtitle:
      "This policy explains how Goodweeks uses cookies and similar technologies to improve your experience.",
  },
  sections: [
    {
      id: "what-are-cookies",
      title: "What Are Cookies?",
      paragraphs: [
        "Cookies are small text files that are stored on your device when you visit a website. They help websites function properly, remember your preferences, and improve user experience.",
        "Cookies do not typically contain personally identifiable information, but they may be linked to information you provide to us.",
      ],
    },
    {
      id: "how-we-use-cookies",
      title: "How We Use Cookies",
      paragraphs: ["Goodweeks uses cookies to:"],
      bullets: [
        "Ensure the website functions correctly",
        "Remember your login details and preferences",
        "Improve booking experience",
        "Analyze website traffic and performance",
        "Enhance security and prevent fraud",
      ],
    },
    {
      id: "types-of-cookies",
      title: "Types of Cookies",
      cookieTypes: [
        {
          label: "A. Essential Cookies",
          description:
            "These cookies are necessary for the website to function properly. They enable core features such as secure login and booking transactions.",
        },
        {
          label: "B. Performance & Analytics Cookies",
          description:
            "These cookies help us understand how visitors interact with our website, allowing us to improve functionality and user experience.",
        },
        {
          label: "C. Functional Cookies",
          description:
            "These cookies remember your preferences, such as language and location settings.",
        },
        {
          label: "D. Marketing Cookies",
          description:
            "These cookies may be used to deliver relevant advertisements and measure campaign effectiveness.",
        },
      ],
    },
    {
      id: "third-party-cookies",
      title: "Third-Party Cookies",
      paragraphs: [
        "Some cookies may be placed by third-party services, such as analytics providers or payment processors. These third parties have their own privacy and cookie policies.",
        "We do not control third-party cookies.",
      ],
    },
    {
      id: "manage-cookies",
      title: "How to Manage Cookies",
      paragraphs: [
        "You can manage or disable cookies through your browser settings. Most browsers allow you to:",
      ],
      bullets: [
        "View stored cookies",
        "Delete cookies",
        "Block certain types of cookies",
        "Set preferences for specific websites",
      ],
      afterBulletsParagraphs: [
        "Please note that disabling essential cookies may affect website functionality. You may also manage your preferences through our Cookie Settings banner (if applicable).",
      ],
    },
    {
      id: "changes",
      title: "Changes to This Cookie Policy",
      paragraphs: [
        "We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.",
      ],
    },
    {
      id: "contact",
      title: "Contact Us",
      paragraphs: ["If you have questions regarding these Terms, please contact us at:"],
      contactEmail: "support@goodweeks.com",
    },
  ],
};