"use client";

import { useApp } from "@/components/providers/AppProvider";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";

const sections: { heading?: string; body: string }[] = [
  {
    body: "This tool is made available to you for a fee. It is based on information obtained from a professional analysis of our company's compliance with the Privacy Policy. However, because compliance is a complex process and every situation is different, the information provided should be considered as complete and accurate.",
  },
  {
    body: "The documents you download should be considered as unbiased information unless you request a review and verification of the facts by the Commission. As a result, you are solely responsible for the interpretation of the information provided, the advice you draw from it and your adaptation of the information for use in your business. The use and operation of this tool is therefore at your sole risk and at your own risk.",
  },
  {
    heading: "Definition",
    body: "Publisher: A natural or legal person who publishes a communication service to the public online.",
  },
  {
    body: "Page: All pages, websites and online services provided by the publisher.",
  },
  {
    heading: "Data we store",
    body: "E-Radio keeps your listening history, saved list, downloads and reminders on this device so the app can restore them when you return. Nothing is transmitted to a server in this build.",
  },
  {
    heading: "Your choices",
    body: "You can clear your listening history from Settings at any time, turn notifications off per source, and remove downloads individually. Signing out clears the session flag but leaves your saved content in place.",
  },
];

export default function PrivacyPolicyPage() {
  const { t } = useApp();

  return (
    <div>
      <PageHeader title={t("privacyPolicy")} />

      <Container className="pt-6 lg:pt-8">
        <article className="mx-auto max-w-2xl">
          <header className="text-center">
            <h1 className="text-[19px] font-semibold text-ink lg:text-[24px]">
              Privacy Policy (GDPR)
            </h1>
            <p className="mt-1 text-[16px] text-ink-soft">Legal Information</p>
            <p className="text-[16px] text-ink-soft">About the Site</p>
          </header>

          <div className="mt-6 space-y-6">
            {sections.map((section, index) => (
              <section
                key={index}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                {section.heading && (
                  <h2 className="mb-1.5 text-center text-[16px] font-semibold text-ink">
                    {section.heading}
                  </h2>
                )}
                <p className="text-center text-[15px] leading-7 text-ink-soft">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <p className="mt-10 text-center text-[12.5px] text-ink-faint">
            Last updated 18 August 2026
          </p>
        </article>
      </Container>
    </div>
  );
}
