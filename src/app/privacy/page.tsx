import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for the TEIHSRA Health Intelligence website.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | TEIHSRA",
    description: "Privacy Policy for the TEIHSRA Health Intelligence website.",
    url: "https://teihsra.com/privacy",
    siteName: "TEIHSRA Health Intelligence",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#060609] text-[#F5F3F8]">
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-10 sm:py-20">
        <Link
          href="/"
          className="text-xs tracking-[0.24em] text-[#9B91FF] transition hover:text-white"
        >
          ← TEIHSRA
        </Link>

        <div className="mt-16 border-b border-white/10 pb-12">
          <p className="text-xs tracking-[0.3em] text-[#9B91FF]">
            LEGAL
          </p>

          <h1 className="mt-5 text-4xl font-light tracking-[-0.04em] sm:text-6xl">
            Privacy Policy
          </h1>

          <p className="mt-5 text-sm text-white/40">
            Updated 25 December 2026
          </p>
        </div>

        <div className="space-y-12 py-14 text-[15px] leading-8 text-white/60">
          <section>
            <h2 className="text-xl font-normal text-white">
              1. About this policy
            </h2>

            <p className="mt-4">
              This Privacy Policy describes how TEIHSRA Health Intelligence
              (“TEIHSRA”, “we”, “us” or “our”) handles information in
              connection with the public website at teihsra.com.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-white">
              2. Information collected
            </h2>

            <p className="mt-4">
              When you visit this website, limited technical and usage
              information may be collected automatically. This can include
              information such as browser type, device type, approximate
              location, pages visited, referral source and interaction with
              the website.
            </p>

            <p className="mt-4">
              If you contact TEIHSRA by email, we may retain the information
              you voluntarily provide in order to respond to your enquiry.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-white">
              3. Analytics
            </h2>

            <p className="mt-4">
              Optional Google Analytics tracking has been suspended on this website. 
              Essential website hosting and security services may still process
              technical request information. Previous analytics information
              is subject to the applicable provider and account retention settings.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-white">
              4. Clinical and patient information
            </h2>

            <p className="mt-4">
              The public TEIHSRA website is not intended for the submission
              of patient records, clinical documents, medical images,
              protected health information or other sensitive clinical data.
              Please do not send patient-identifiable information through the
              public website or general contact email.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-white">
              5. How information may be used
            </h2>

            <p className="mt-4">
              Information collected through this website may be used to
              deliver the website, maintain security and respond to communications.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-white">
              6. Third-party services
            </h2>

            <p className="mt-4">
              TEIHSRA may use third-party infrastructure and services for
              website hosting, email and related functionality.
              Those providers may process limited information according to
              their own applicable terms and privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-white">
              7. Data security
            </h2>

            <p className="mt-4">
              Reasonable technical and organisational measures are used to
              protect information associated with the website. However, no
              internet-based system can be guaranteed to be completely
              secure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-normal text-white">
              8. Changes to this policy
            </h2>

            <p className="mt-4">
              This policy may be updated as TEIHSRA, its website and its
              services evolve. The effective date above will be revised when
              material changes are published.
            </p>
          </section>

          <section id="privacy-requests">
            <h2 className="text-xl font-normal text-white">
              9. Privacy requests and grievances
            </h2>

            <p className="mt-4">
              Depending on applicable law and the processing involved, you may request information about your personal data, correction, completion, updating, erasure, withdrawal of consent for consent-based processing, grievance resolution or nomination. Some information may need to be retained for lawful purposes. We must verify identity and representative authority before taking action.
            </p>
            <p className="mt-4">For questions about clinical records, contact the hospital, clinic or practitioner responsible for them. For TEIHSRA account or product privacy requests, contact{" "}
              <a
                href="mailto:connect@teihsra.com?subject=Privacy%20inquiry"
                className="text-[#B7ADFF] transition hover:text-white"
              >
                connect@teihsra.com
              </a>
              . Do not send medical records, patient identifiers, identity documents, passwords, recordings or clinical screenshots in ordinary email. Request a secure method first. An inquiry does not itself verify your identity or authorise a decision.
            </p>
            <details lang="mr" className="mt-6"><summary className="cursor-pointer text-white">गोपनीयतेबाबत विनंती (मराठी)</summary>
              <p className="mt-3">वैयक्तिक माहितीचा वापर, दुरुस्ती, हटवण्याची विनंती, संमती मागे घेणे किंवा गोपनीयतेची तक्रार यासाठी <a href="mailto:connect@teihsra.com?subject=Privacy%20inquiry">connect@teihsra.com</a> येथे संपर्क साधा. रुग्णालयाच्या नोंदींबाबत संबंधित रुग्णालयाशी संपर्क साधा. सामान्य ईमेलवर वैद्यकीय नोंदी किंवा ओळखपत्र पाठवू नका; सुरक्षित संपर्कमार्ग विचारा.</p>
            </details>
            <details lang="hi" className="mt-6"><summary className="cursor-pointer text-white">गोपनीयता अनुरोध (हिन्दी)</summary>
              <p className="mt-3">व्यक्तिगत जानकारी के उपयोग, सुधार, मिटाने के अनुरोध, सहमति वापस लेने या गोपनीयता शिकायत के लिए <a href="mailto:connect@teihsra.com?subject=Privacy%20inquiry">connect@teihsra.com</a> पर संपर्क करें। अस्पताल के अभिलेखों के लिए संबंधित अस्पताल से संपर्क करें। सामान्य ईमेल से चिकित्सकीय अभिलेख या पहचान-पत्र न भेजें; सुरक्षित संपर्क का तरीका पूछें।</p>
            </details>
          </section>
          <section>
            <h2 className="text-xl font-normal text-white">Product privacy information</h2>
            <p className="mt-4">This website notice does not replace the privacy information or institutional responsibilities of individual products.</p>
            <ul className="mt-4 list-disc pl-6 space-y-2">
              <li><a href="https://anvaya.teihsra.com/privacy.html">Anvaya — clinical documentation</a></li>
              <li><a href="https://nukta.teihsra.com/privacy.html">Nukta — private surgical logbook</a></li>
              <li><a href="https://alipta.teihsra.com/privacy.html">Alipta — local image editing</a></li>
              <li><a href="https://shalya.teihsra.com/privacy.html">Shalya — synthetic prototype</a></li>
              <li><a href="https://samvaad.teihsra.com">Samvaad — development preview</a></li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}