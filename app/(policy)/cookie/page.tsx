import React from "react";
import TermsPageHeader from "@/features/terms/components/Termspageheader";
import TermsSection from "@/features/terms/components/Termssection";
import BulletList from "@/features/terms/components/Bulletlist";
import CookieTypeList from "@/features/cookie/components/Cookietypelist";
import { cookieData } from "@/features/cookie/constants/cookiepolicydata";

const CookiePolicyPage = () => {
  return (
    <main className="mb-20 mt-10">
      <div className="container">

        {/* Page Header */}
        <TermsPageHeader
          title={cookieData.header.title}
          subtitle={cookieData.header.subtitle}
        />

        {/* Divider */}
        <hr className="border-t border-gray-200 my-6 md:my-7" />

        {/* Sections */}
        <div className="flex flex-col gap-9">
          {cookieData.sections.map((section) => (
            <TermsSection key={section.id} title={section.title}>

              {section.paragraphs?.map((para, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-[19px] text-gray-600 mb-1 last:mb-0"
                >
                  {para}
                </p>
              ))}

              {section.cookieTypes && (
                <CookieTypeList items={section.cookieTypes} />
              )}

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
};

export default CookiePolicyPage;