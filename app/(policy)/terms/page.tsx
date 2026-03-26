import React from "react";
import TermsPageHeader from "@/features/terms/components/Termspageheader";
import TermsSection from "@/features/terms/components/Termssection";
import BulletList from "@/features/terms/components/Bulletlist";
import { termsData } from "@/features/terms/constants/termsdata";

const TermsOfServicePage = () => {
  return (
    <main className="mt-10 mb-20">
      <div className="container">

        {/* Page Header */}
        <TermsPageHeader
          title={termsData.header.title}
          subtitle={termsData.header.subtitle}
        />

        {/* Divider */}
        <hr className="border-t border-gray-200 my-6 md:my-7" />

        {/* Sections */}
        <div className="flex flex-col gap-9">
          {termsData.sections.map((section) => (
            <TermsSection key={section.id} title={section.title}>

              {section.paragraphs?.map((para, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-[19px] text-gray-600 mb-1 last:mb-0"
                >
                  {para}
                </p>
              ))}

              {section.bullets && <BulletList items={section.bullets} />}

              {section.afterBulletsParagraphs?.map((para, i) => (
                <p
                  key={`after-${i}`}
                  className="text-[15px] leading-[19px] text-gray-600 mb-1 last:mb-0"
                >
                  {para}
                </p>
              ))}

              {section.contactEmail && (
                <a
                  href={`mailto:${section.contactEmail}`}
                  className="inline-block mt-2 text-[15px] leading-[19px] font-bold text-gray-900 border-b-2 border-gray-900 hover:opacity-60 transition-opacity duration-200"
                >
                  {section.contactEmail}
                </a>
              )}

            </TermsSection>
          ))}
        </div>

      </div>
    </main>
  );
}

export default TermsOfServicePage;