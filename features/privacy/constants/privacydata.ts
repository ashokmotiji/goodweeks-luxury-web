import { PolicyData } from "@/features/cookie/types/policy.types";

export const privacyData: PolicyData = {
  header: {
    title: "Privacy Policy",
    subtitle:
      "Please read these terms carefully before using Goodweeks or making a booking through our platform.",
  },
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      paragraphs: [
        "Goodweeks (\"we,\" \"our,\" or \"us\") values your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website, mobile platform, and booking services.",
        "By using our services, you agree to the practices described in this policy.",
      ],
    },
    {
      id: "information-we-collect",
      title: "Information We Collect",
      paragraphs: [
        "We collect information to provide and improve our hotel booking services.",
      ],
      cookieTypes: [
        {
          label: "A. Personal Information",
          description: "When you create an account or make a booking, we may collect:",
        },
        {
          label: "B. Booking Information",
          description: "",
        },
        {
          label: "C. Technical Information",
          description: "When you use our website, we may automatically collect:",
        },
      ],
      cookieTypeBullets: {
        "A. Personal Information": [
          "Full name",
          "Email address",
          "Phone number",
          "Billing address",
          "Payment details",
          "Government identification details (if required by property or law)",
        ],
        "B. Booking Information": [
          "Travel dates",
          "Guest details",
          "Room preferences",
          "Special requests",
          "Booking history",
        ],
        "C. Technical Information": [
          "IP address",
          "Browser type",
          "Device information",
          "Pages visited",
          "Usage activity",
        ],
      },
    },
    {
      id: "how-we-use",
      title: "How We Use Your Information",
      paragraphs: ["We use your information to:"],
      bullets: [
        "Process and confirm hotel bookings",
        "Communicate booking updates and notifications",
        "Provide customer support",
        "Improve our services and user experience",
        "Prevent fraud and enhance security",
        "Comply with legal obligations",
      ],
      afterBulletsParagraphs: [
        "We process your information only when necessary for legitimate business purposes.",
      ],
    },
    {
      id: "how-we-share",
      title: "How We Share Your Information",
      paragraphs: ["How We Share Your Information"],
      bullets: [
        "Hotels and property partners to complete reservations",
        "Payment processors to securely process transactions",
        "Service providers assisting in technical operations",
        "Legal authorities if required by law",
      ],
      afterBulletsParagraphs: [
        "We do not sell your personal information to third parties.",
      ],
    },
    {
      id: "data-security",
      title: "Data Security",
      paragraphs: [
        "We implement appropriate technical and organizational measures to protect your personal data from unauthorized access, loss, misuse, or alteration. While we strive to protect your information, no online system can guarantee complete security.",
      ],
    },
    {
      id: "data-retention",
      title: "Data Retention",
      paragraphs: ["We retain your personal data only for as long as necessary to:"],
      bullets: [
        "Fulfill booking services",
        "Comply with legal requirements",
        "Resolve disputes",
        "Enforce agreements",
      ],
      afterBulletsParagraphs: [
        "When no longer required, your data is securely deleted or anonymized.",
      ],
    },
    {
      id: "your-rights",
      title: "Your Rights",
      paragraphs: ["Depending on your location, you may have the right to:"],
      bullets: [
        "Access your personal data",
        "Correct inaccurate information",
        "Request deletion of your data",
        "Object to certain data processing",
        "Withdraw consent where applicable",
      ],
      afterBulletsParagraphs: [
        "To exercise your rights, please contact us using the details below.",
      ],
    },
    {
      id: "international-transfers",
      title: "International Data Transfers",
      paragraphs: [
        "If you access our services from outside our operating country, your information may be transferred and processed in other jurisdictions where our partners or service providers operate.",
      ],
    },
    {
      id: "third-party-links",
      title: "Third-Party Links",
      paragraphs: [
        "Our platform may contain links to third-party websites. We are not responsible for the privacy practices of those websites. We encourage you to review their privacy policies separately.",
      ],
    },
    {
      id: "childrens-privacy",
      title: "Children's Privacy",
      paragraphs: [
        "Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from minors.",
      ],
    },
    {
      id: "changes",
      title: "Changes to This Privacy Policy",
      paragraphs: [
        "We may update this Privacy Policy from time to time. Any updates will be posted on this page with a revised \"Last Updated\" date.",
      ],
    },
    {
      id: "contact",
      title: "Contact Us",
      paragraphs: [
        "If you have questions about this Privacy Policy or your personal data, please contact us at:",
      ],
      contactEmail: "support@goodweeks.com",
    },
  ],
};