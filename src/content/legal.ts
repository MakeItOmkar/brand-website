
import type { LegalDocument } from "@/types";

/**
 * Production legal documents for MAKEIT4U.
 *
 * IMPORTANT:
 * Replace the values in COMPANY DETAILS before publishing:
 * - Legal business/entity name
 * - Registered/business address
 * - Phone number
 * - Grievance/contact email if different from info@
 * - Effective date
 * - Governing jurisdiction, if you want something more specific than India
 *
 * This content is a website/business-policy template and should be
 * reviewed by a qualified legal professional before final publication.
 */

const COMPANY_NAME = "MAKEIT4U";
const CONTACT_EMAIL = "info@makeit4u.com";
const WEBSITE = "https://makeit4u.com";

export const legalDocuments: readonly LegalDocument[] = [
  // ---------------------------------------------------------------------------
  // PRIVACY POLICY
  // ---------------------------------------------------------------------------
  {
    slug: "privacy",
    title: "Privacy Policy",
    description:
      `How ${COMPANY_NAME} collects, uses, stores, shares, and protects personal information when you use our website or engage our services.`,
    sections: [
      {
        heading: "1. Introduction",
        body: [
          `${COMPANY_NAME} ("MAKEIT4U", "we", "us", or "our") respects your privacy and is committed to handling personal information responsibly.`,
          `This Privacy Policy explains how we collect, use, disclose, retain, and protect information when you visit ${WEBSITE}, contact us, submit an inquiry, request a quotation, purchase or engage our services, or otherwise interact with us.`,
          "By using our website or providing information to us, you acknowledge that you have read and understood this Privacy Policy. Where applicable, we will obtain consent or rely on another lawful basis before processing personal information.",
          "This policy should be read together with our Terms of Service and any project-specific agreement, statement of work, proposal, invoice, or other contractual document that applies to your engagement.",
        ],
      },

      {
        heading: "2. Business and contact details",
        body: [
          `Business name: ${COMPANY_NAME}.`,
          `Website: ${WEBSITE}.`,
          `General privacy and support email: ${CONTACT_EMAIL}.`,
          "Registered/business address: [INSERT YOUR ACTUAL REGISTERED OR BUSINESS ADDRESS].",
          "Phone/contact number: [INSERT YOUR ACTUAL BUSINESS PHONE NUMBER, IF APPLICABLE].",
          "If you have a privacy-related request, complaint, correction request, deletion request, or question about this policy, please contact us using the details above.",
        ],
      },

      {
        heading: "3. Information we collect",
        body: [
          "We may collect information that you voluntarily provide to us, including your name, email address, telephone number, company or organization name, project requirements, budget information, preferred services, messages, attachments, and other information contained in an inquiry or communication.",
          "If you become a client, we may additionally process information reasonably necessary to provide services, manage the project, communicate with you, issue invoices, process payments, maintain project records, and comply with applicable legal or accounting requirements.",
          "We may automatically receive limited technical information when you use our website, such as IP address, browser type, device type, operating system, referring page, pages viewed, approximate location derived from technical information, timestamps, and similar diagnostic information.",
          "We may receive information from service providers that support our website, hosting, analytics, communication, payment, security, or other business operations.",
          "We do not intentionally request sensitive personal information unless it is reasonably necessary for a specific service and there is an appropriate lawful basis for processing it.",
        ],
      },

      {
        heading: "4. Information you should not submit",
        body: [
          "Unless specifically requested and appropriately protected, please do not submit passwords, payment-card numbers, bank-account credentials, government identification numbers, authentication codes, private encryption keys, or other highly confidential information through website forms, email, or ordinary project communications.",
          "If a project requires sensitive information, we may provide a more appropriate method for securely sharing it.",
        ],
      },

      {
        heading: "5. How we use personal information",
        body: [
          "We may use personal information to respond to inquiries and requests.",
          "We may use information to prepare quotations, proposals, statements of work, invoices, project plans, and other business documents.",
          "We may use information to provide, maintain, customize, troubleshoot, and improve our services.",
          "We may use information to communicate with you about projects, payments, deadlines, updates, support requests, service changes, and other matters related to your engagement.",
          "We may use information to prevent fraud, abuse, unauthorized access, security incidents, and misuse of our website or services.",
          "We may use information to comply with applicable laws, regulations, legal proceedings, governmental requests, accounting requirements, and legitimate business obligations.",
          "Where permitted by applicable law, we may use aggregated or de-identified information for analytics, service improvement, reporting, and business planning.",
          "We will not use personal information for a materially incompatible purpose without an appropriate legal basis or notice where required by applicable law.",
        ],
      },

      {
        heading: "6. Legal basis and consent",
        body: [
          "Depending on the circumstances and applicable law, processing may be based on your consent, performance or preparation of a contract, compliance with a legal obligation, a legitimate or otherwise lawful business purpose, prevention of fraud or security threats, or another legally recognized basis.",
          "Where processing is based on consent and applicable law gives you the right to withdraw that consent, you may withdraw it by contacting us. Withdrawal will not affect processing that occurred lawfully before withdrawal.",
          "Certain information may need to be retained or processed even after a withdrawal or deletion request where retention is required or permitted by applicable law, contractual obligations, dispute resolution, security, accounting, or fraud prevention requirements.",
        ],
      },

      {
        heading: "7. Cookies and similar technologies",
        body: [
          "Our website may use cookies, local storage, pixels, tags, or similar technologies to provide essential functionality, remember preferences, understand website usage, improve performance, and maintain security.",
          "Some cookies may be placed by third-party services used on our website, such as analytics, hosting, security, embedded media, or other technology providers.",
          "Where required by applicable law, non-essential cookies or similar technologies will be used only after obtaining the appropriate consent.",
          "You can manage or disable cookies through your browser settings. Some website features may not function correctly if essential cookies are disabled.",
        ],
      },

      {
        heading: "8. Analytics",
        body: [
          "Optional first-party website analytics are disabled unless you choose Allow analytics using the website's privacy choices. You may decline or change your choice at any time using the persistent Privacy choices control.",
          "If enabled, analytics record page paths, timestamps, a random session-scoped pseudonymous identifier, the referring website's origin, allowlisted UTM campaign values, broad browser/operating-system/device categories, and selected call-to-action clicks. We do not send contact-form values, passwords, raw browser user-agent strings, or full referrer URLs to analytics.",
          "Visitor events are stored in a MongoDB Atlas visitorEvents collection and expire after the configured retention period, which defaults to 395 days and can be set between 30 and 730 days. Short-lived rate-limit records use HMAC-protected request identities and expire automatically.",
          "We do not intentionally use analytics to sell your personal information.",
        ],
      },

      {
        heading: "Website inquiries",
        body: [
          "When you submit a contact inquiry, we use the name, email address, selected service, estimated budget, and project details you provide to respond to your request.",
          "Inquiry details are sent to our configured email inbox and saved in a restricted-access Google Sheets spreadsheet. Contact-form values are not stored in the website's MongoDB analytics database.",
          "If one delivery integration is temporarily unavailable, we attempt the other and report the delivery status. If both fail, the form remains available for you to retry. Please do not include passwords, payment credentials, or other highly sensitive information in project details.",
        ],
      },

      {
        heading: "9. Service providers and third parties",
        body: [
          "We may share information with carefully selected service providers that help us operate our business, such as website hosting providers, domain providers, cloud storage providers, analytics providers, email and communication services, payment processors, accounting providers, security providers, and technical contractors.",
          "These providers may process information only to perform services for us or for purposes otherwise permitted by applicable law and their contractual arrangements with us.",
          "We may also disclose information where necessary to comply with law, enforce our agreements, protect our rights or property, investigate suspected fraud or abuse, respond to lawful requests, or protect the safety of users or others.",
          "We do not sell your personal information as a business practice.",
        ],
      },

      {
        heading: "10. Payments",
        body: [
          "If you make a payment for our services, payment information may be processed by a third-party payment processor or financial institution.",
          "We generally do not need to store complete payment-card information on our own systems. Payment processors may collect and process payment information according to their own privacy policies and applicable security requirements.",
          "Invoices, transaction references, payment status, billing information, and related records may be retained for accounting, tax, legal, fraud-prevention, and business-record purposes.",
        ],
      },

      {
        heading: "11. Hosting, infrastructure, and security providers",
        body: [
          "Our website and project infrastructure may be hosted using third-party infrastructure providers. These providers may process technical information such as IP addresses, server logs, timestamps, device information, and diagnostic information as necessary to operate and secure their infrastructure.",
          "Where third-party infrastructure is used for client projects, the applicable project agreement may contain additional provisions concerning hosting, access, backups, security, and data processing.",
        ],
      },

      {
        heading: "12. Client project information",
        body: [
          "When you engage us for website development, UI/UX design, hosting, maintenance, content, branding, student project assistance, or other services, we may process project-related information provided by you.",
          "You are responsible for ensuring that you have the necessary rights, permissions, licenses, and lawful authority to provide content, personal information, images, documents, trademarks, source material, or other assets to us for use in the project.",
          "Where we process personal information on your instructions as part of a client project, the applicable statement of work or separate data-processing terms may determine the respective responsibilities of the parties.",
        ],
      },

      {
        heading: "13. International processing and transfers",
        body: [
          "Depending on the service providers and infrastructure used, personal information may be processed or stored in India or other countries.",
          "Where personal information is transferred across borders, we will take steps required by applicable law and our contractual arrangements to provide an appropriate level of protection.",
          "By using our services, you acknowledge that third-party technology providers involved in delivering the service may operate infrastructure outside your country, subject to applicable legal requirements.",
        ],
      },

      {
        heading: "14. Data retention",
        body: [
          "We retain personal information only for as long as reasonably necessary for the purpose for which it was collected, to provide services, maintain business records, resolve disputes, enforce agreements, comply with legal or accounting requirements, prevent fraud, and protect our legitimate interests.",
          "Retention periods may differ depending on the type of information and the nature of the relationship.",
          "When information is no longer required, we may securely delete, anonymize, aggregate, or otherwise dispose of it in accordance with applicable law and our operational procedures.",
        ],
      },

      {
        heading: "15. Data security",
        body: [
          "We use reasonable technical and organizational measures designed to protect information against unauthorized access, loss, misuse, alteration, disclosure, or destruction.",
          "Security measures may include access controls, authentication controls, secure hosting, encryption where appropriate, backups, monitoring, software updates, and restricted access to project information.",
          "No website, transmission method, storage system, or electronic communication is completely secure. Accordingly, we cannot guarantee absolute security.",
          "If we become aware of a security incident affecting personal information, we will take appropriate steps to investigate, contain, remediate, and provide notifications where required by applicable law.",
        ],
      },

      {
        heading: "16. Your privacy rights and choices",
        body: [
          "Subject to applicable law, you may have rights relating to your personal information, including the right to request access to information we hold about you, correction of inaccurate information, deletion or erasure in appropriate circumstances, withdrawal of consent where applicable, and other rights provided by applicable data-protection law.",
          "You may also request information about how your personal information is being used or shared where applicable.",
          `To make a request, contact us at ${CONTACT_EMAIL} with sufficient information for us to identify the request and respond appropriately.`,
          "We may need to verify the identity or authority of the person making a request before disclosing, correcting, or deleting information.",
          "We may refuse or limit a request where permitted or required by applicable law, including where retention is necessary for legal compliance, security, fraud prevention, contractual obligations, or establishment or defense of legal claims.",
        ],
      },

      {
        heading: "17. Complaints and grievance handling",
        body: [
          `If you have a privacy concern or complaint, please first contact us at ${CONTACT_EMAIL}.`,
          "We will review the complaint and take reasonable steps to address it in accordance with applicable law and our internal procedures.",
          "Where applicable law provides access to a regulatory authority, adjudicatory body, or other grievance mechanism, you may also have the right to approach that authority after following the applicable process.",
          "If a designated grievance or privacy officer is appointed by MAKEIT4U, the current contact details will be published on this website or otherwise communicated to affected individuals.",
        ],
      },

      {
        heading: "18. Children's privacy",
        body: [
          "Our general services are intended for adults and businesses and are not directed specifically at children.",
          "We do not knowingly request or intentionally collect children's personal information for unnecessary purposes.",
          "Where a service involves a child or student and personal information is required, we expect the relevant parent, guardian, educational institution, or other authorized person to provide the information and necessary permissions as required by applicable law.",
          "If you believe that a child has provided personal information to us without appropriate authorization, please contact us so that we can review and take appropriate action.",
        ],
      },

      {
        heading: "19. Third-party websites and links",
        body: [
          "Our website may contain links to third-party websites, services, social-media platforms, payment providers, portfolios, or other external resources.",
          "We do not control the privacy practices, security, availability, or content of third-party websites. Your use of those services is subject to their own terms and privacy policies.",
          "We recommend reviewing the privacy policy of any third-party service before submitting personal information to it.",
        ],
      },

      {
        heading: "20. Business transfers",
        body: [
          "If MAKEIT4U is involved in a merger, acquisition, restructuring, financing, sale of assets, or other business transaction, personal information may be transferred as part of that transaction where permitted by law.",
          "Any such transfer will remain subject to applicable privacy and data-protection requirements.",
        ],
      },

      {
        heading: "21. Changes to this Privacy Policy",
        body: [
          "We may update this Privacy Policy from time to time to reflect changes in our services, technology, business practices, or applicable law.",
          "The updated version will be published on this website with a revised effective or updated date where appropriate.",
          "Where a change materially affects your rights or how we process personal information, we will provide additional notice where required by applicable law.",
        ],
      },

      {
        heading: "22. Effective date and contact",
        body: [
          "Effective date: [INSERT EFFECTIVE DATE].",
          "Last updated: [INSERT LAST UPDATED DATE].",
          `For privacy questions, requests, or complaints, contact ${COMPANY_NAME} at ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // TERMS OF SERVICE
  // ---------------------------------------------------------------------------
  {
    slug: "terms",
    title: "Terms of Service",
    description:
      `Terms governing access to the ${COMPANY_NAME} website and the purchase and delivery of ${COMPANY_NAME} services.`,
    sections: [
      {
        heading: "1. Agreement and acceptance",
        body: [
          `These Terms of Service ("Terms") govern your use of ${WEBSITE} and your purchase or engagement of services from ${COMPANY_NAME} ("MAKEIT4U", "we", "us", or "our").`,
          "By using our website, requesting a quotation, approving a proposal, signing a statement of work, making a payment, or otherwise engaging our services, you agree to these Terms to the extent they apply to your interaction with us.",
          "If a separate signed agreement, statement of work, proposal, service agreement, or order specifically applies to your project, that document will govern the project to the extent of any conflict with these general Terms.",
          "If you do not agree with these Terms, please do not use the website or engage our services.",
        ],
      },

      {
        heading: "2. Business information",
        body: [
          `Business name: ${COMPANY_NAME}.`,
          `Website: ${WEBSITE}.`,
          `Contact email: ${CONTACT_EMAIL}.`,
          // "Business/registered address: [INSERT YOUR ACTUAL BUSINESS OR REGISTERED ADDRESS].",
          // "Phone: [INSERT YOUR BUSINESS PHONE NUMBER, IF APPLICABLE].",
        ],
      },

      {
        heading: "3. Services",
        body: [
          "MAKEIT4U may provide services including portfolio development, website development, UI/UX design, hosting and domain services, maintenance and support, content writing, student project assistance, logo and branding design, and other digital or creative services.",
          "The exact services, deliverables, milestones, technology, number of revisions, timelines, pricing, hosting arrangements, support period, and acceptance criteria will be determined by the applicable proposal, quotation, statement of work, order, or written project confirmation.",
          "Not every service listed on the website is necessarily available for every client, location, project type, or technical environment.",
        ],
      },

      {
        heading: "4. Quotes, proposals, and scope",
        body: [
          "Website descriptions, sample work, indicative prices, estimates, and informal communications are provided for general information unless expressly identified as a binding quotation or proposal.",
          "A project scope becomes binding only when confirmed through an applicable written agreement, statement of work, approved proposal, order, or other written confirmation accepted by both parties.",
          "Work requested outside the agreed scope may be treated as a change request and may result in additional fees and timeline adjustments.",
          "We may decline a project or requested feature that we reasonably believe is unlawful, unsafe, technically infeasible, unethical, outside our capabilities, or inconsistent with our policies.",
        ],
      },

      {
        heading: "5. Project requirements and client responsibilities",
        body: [
          "The client must provide accurate project information, required content, branding assets, credentials, approvals, technical access, feedback, and other materials reasonably necessary for the project.",
          "The client is responsible for ensuring that supplied text, images, videos, logos, trademarks, documents, code, data, and other materials are lawfully owned, licensed, or authorized for use.",
          "Delays caused by missing information, delayed approvals, unavailable access, third-party services, or client-requested changes may extend the project timeline.",
          "The client is responsible for reviewing deliverables and providing timely feedback or approval.",
        ],
      },

      {
        heading: "6. Payment terms",
        body: [
          "Unless a different payment schedule is agreed in writing, projects generally require a 30% advance payment before work begins.",
          "The remaining balance and any milestone payments are due according to the applicable proposal, invoice, or statement of work.",
          "Work may be paused if an invoice becomes overdue.",
          "MAKEIT4U may withhold final delivery, production deployment, source files, domain transfer, hosting transfer, or other final deliverables until all amounts due have been paid, where legally and contractually permitted.",
          "Taxes, government charges, domain fees, hosting fees, paid plugins, premium assets, third-party subscriptions, payment-processing fees, or other external costs may be charged separately where applicable.",
        ],
      },

      {
        heading: "7. Refunds and cancellations",
        body: [
          "Because many digital services involve reserved time, custom design, development, research, configuration, and other work performed specifically for a client, advance payments may be non-refundable once work has commenced, except where a written agreement or applicable law requires otherwise.",
          "If a client cancels a project after work has started, the client may be responsible for payment for work already completed, committed third-party costs, and other non-cancellable expenses.",
          "Any refund, credit, cancellation charge, or settlement will be determined according to the applicable project agreement and mandatory consumer-protection law.",
          "Domain names, hosting plans, third-party subscriptions, licenses, paid software, stock assets, and similar external purchases may be subject to the provider's own refund and cancellation policies.",
        ],
      },

      {
        heading: "8. Revisions and change requests",
        body: [
          "The number of included revisions, if any, will be stated in the applicable proposal or statement of work.",
          "A revision means a reasonable modification to an agreed deliverable and does not automatically include a new concept, redesign, additional page, new functionality, or change in project scope.",
          "Major changes requested after approval may be treated as additional work and may require additional fees and time.",
        ],
      },

      {
        heading: "9. Delivery and acceptance",
        body: [
          "A deliverable may be considered accepted when the client provides written approval, publishes or uses the deliverable, or fails to report a material defect within the review period specified in the applicable project agreement.",
          "Minor bugs, browser differences, third-party outages, or issues outside the agreed scope do not necessarily constitute rejection of a deliverable.",
          "Final delivery may depend on receipt of all required client content, approvals, credentials, payments, and third-party services.",
        ],
      },

      {
        heading: "10. Website development and technical limitations",
        body: [
          "Websites depend on browsers, operating systems, hosting providers, domain registrars, APIs, plugins, libraries, third-party platforms, and other technologies that may change without our control.",
          "We will use commercially reasonable efforts to deliver functionality described in the agreed scope, but we cannot guarantee uninterrupted availability or permanent compatibility with every future browser, device, operating system, API, plugin, or third-party service.",
          "Unless expressly included in writing, ongoing content updates, SEO results, search-engine rankings, social-media performance, third-party API maintenance, malware removal, server administration, or future feature development are not automatically included.",
        ],
      },

      {
        heading: "11. Hosting and domain services",
        body: [
          "Where MAKEIT4U provides hosting or domain-related services, those services may depend on third-party infrastructure and registrar providers.",
          "Domain registration is subject to the rules, availability, renewal requirements, and policies of the applicable domain registrar or registry.",
          "Hosting availability may be affected by maintenance, outages, abuse, security incidents, infrastructure failures, or circumstances outside our reasonable control.",
          "Unless expressly agreed otherwise, the client remains responsible for timely domain renewal and payment of recurring hosting, domain, license, and subscription charges.",
        ],
      },

      {
        heading: "12. Maintenance and support",
        body: [
          "Maintenance and support are provided only to the extent included in the purchased service or applicable support agreement.",
          "Support does not automatically include new features, complete redesigns, third-party platform changes, major migrations, content creation, emergency recovery, or work outside the agreed support scope.",
          "Response times may vary according to the support plan, issue severity, availability of information, and dependency on third-party providers.",
        ],
      },

      {
        heading: "13. Content writing and client-supplied content",
        body: [
          "Where content-writing services are provided, the scope, number of pages, word count, research depth, revision limits, and delivery format will be determined by the applicable project agreement.",
          "The client remains responsible for reviewing factual claims, business information, legal statements, pricing, product information, regulatory claims, and other material before publication.",
          "MAKEIT4U does not guarantee that marketing or website content will produce specific search rankings, leads, sales, conversions, or other business outcomes.",
        ],
      },

      {
        heading: "14. Student project assistance and educational work",
        body: [
          "Where we provide student project assistance, our services are intended to support learning, development, technical understanding, prototyping, documentation, or legitimate academic assistance.",
          "Clients and students remain responsible for complying with their institution's academic-integrity, authorship, examination, and submission policies.",
          "We do not guarantee grades, marks, examination results, admission outcomes, or acceptance of any submission by an educational institution.",
          "Where required by an institution, the student must appropriately disclose external assistance.",
        ],
      },

      {
        heading: "15. Intellectual property",
        body: [
          "Unless otherwise agreed in writing, MAKEIT4U retains ownership of its pre-existing tools, reusable components, frameworks, templates, libraries, processes, know-how, methodologies, internal systems, and other pre-existing intellectual property.",
          "Client-owned content, trademarks, logos, photographs, documents, and other materials supplied by the client remain the client's property or the property of their respective owners.",
          "Ownership or licensing of custom project deliverables will be determined by the applicable proposal or statement of work and may be subject to full payment.",
          "Third-party fonts, stock images, plugins, libraries, themes, software, APIs, and other licensed materials remain subject to their respective licenses and terms.",
        ],
      },

      {
        heading: "16. Portfolio and promotional use",
        body: [
          "Unless the applicable agreement states otherwise, MAKEIT4U may identify completed work as part of its portfolio and marketing materials after public launch.",
          "We will not intentionally disclose confidential information merely for portfolio purposes.",
          "If a project requires confidentiality or prohibits portfolio publication, the client should notify us in writing before or during engagement so that the applicable agreement can address those requirements.",
        ],
      },

      {
        heading: "17. Third-party services",
        body: [
          "Projects may integrate third-party services such as payment gateways, email providers, analytics, maps, social-media services, cloud storage, hosting providers, APIs, plugins, fonts, or other external technology.",
          "Third-party services are controlled by their respective providers and may change their pricing, functionality, availability, APIs, terms, or privacy practices.",
          "We are not responsible for outages, policy changes, suspension, discontinuation, security incidents, or other failures caused by third-party services outside our reasonable control.",
        ],
      },

      {
        heading: "18. Acceptable use",
        body: [
          "You must not use our website or services for unlawful, fraudulent, abusive, malicious, deceptive, defamatory, infringing, harmful, or unauthorized activities.",
          "You must not attempt to gain unauthorized access to our systems, accounts, servers, databases, source code, administrative interfaces, or other protected resources.",
          "You must not introduce malware, ransomware, malicious code, unauthorized tracking mechanisms, or other harmful software into systems we operate or manage.",
          "We may suspend or terminate access where reasonably necessary to protect our systems, personnel, clients, third parties, or legal interests.",
        ],
      },

      {
        heading: "19. Client accounts and credentials",
        body: [
          "Where we create or manage accounts for a client, the client is responsible for maintaining appropriate authorization and security for its own users and credentials.",
          "Clients should not share passwords unnecessarily and should use strong, unique credentials and multi-factor authentication where available.",
          "MAKEIT4U will not knowingly request unnecessary passwords or authentication information through insecure channels.",
        ],
      },

      {
        heading: "20. Confidentiality",
        body: [
          "Each party may receive confidential business, technical, financial, or project information from the other party.",
          "The receiving party should use reasonable care to protect confidential information and use it only for purposes related to the engagement, subject to applicable agreements.",
          "Confidentiality obligations generally do not apply to information that is publicly available without breach, independently developed, lawfully obtained from another source, or required to be disclosed by law.",
          "A separate non-disclosure agreement may be executed where a project requires additional confidentiality protections.",
        ],
      },

      {
        heading: "21. Security and backups",
        body: [
          "We take reasonable measures to protect systems and project information, but no digital system is completely secure.",
          "Unless backup services are expressly included in writing, the client remains responsible for maintaining independent backups of important content, source code, databases, credentials, and business records.",
          "Where we provide backups, backup frequency, retention, restoration scope, and recovery objectives will depend on the applicable hosting or maintenance plan.",
        ],
      },

      {
        heading: "22. Warranties and disclaimers",
        body: [
          "Except where expressly stated in a written agreement or required by applicable law, our website and general informational content are provided on an 'as is' and 'as available' basis.",
          "We do not guarantee that the website will always be available, error-free, secure, uninterrupted, or compatible with every device or third-party environment.",
          "We do not guarantee specific business results, revenue, leads, sales, rankings, academic results, employment outcomes, or other outcomes from our services.",
          "Nothing in these Terms excludes or limits a warranty, consumer right, or other protection that cannot lawfully be excluded or limited.",
        ],
      },

      {
        heading: "23. Limitation of liability",
        body: [
          "To the maximum extent permitted by applicable law, MAKEIT4U will not be responsible for indirect, incidental, special, consequential, exemplary, or punitive losses arising from the use of our website or services.",
          "This may include loss of profits, revenue, business opportunities, goodwill, anticipated savings, data, or business interruption, except to the extent such limitation is prohibited by applicable law.",
          "For paid services, and to the extent permitted by law, our aggregate liability arising from a particular project will generally not exceed the amount actually paid to MAKEIT4U for the specific services giving rise to the claim, unless the applicable written agreement states otherwise.",
          "Nothing in these Terms is intended to exclude liability that cannot legally be excluded or limited.",
        ],
      },

      {
        heading: "24. Indemnification",
        body: [
          "To the extent permitted by applicable law, the client agrees to indemnify and hold MAKEIT4U harmless from third-party claims, losses, liabilities, damages, and reasonable costs arising from the client's unlawful use of our services, violation of these Terms, infringement of third-party rights through client-supplied materials, or unauthorized content or instructions supplied by the client.",
          "This provision does not apply to the extent that a claim is caused by MAKEIT4U's own unlawful conduct, negligence, or breach that cannot legally be shifted to the client.",
        ],
      },

      {
        heading: "25. Suspension and termination",
        body: [
          "We may suspend or terminate services where a client materially breaches the applicable agreement, fails to make required payments, engages in unlawful or abusive conduct, creates a significant security risk, or otherwise creates a material risk to our business or third parties.",
          "A client may terminate a project according to the cancellation provisions of the applicable proposal or statement of work.",
          "Termination does not automatically eliminate payment obligations for work already performed, approved expenses, committed third-party costs, or other amounts that became due before termination.",
        ],
      },

      {
        heading: "26. Force majeure",
        body: [
          "Neither party will be responsible for failure or delay caused by events beyond its reasonable control, including natural disasters, war, terrorism, civil unrest, government action, internet or infrastructure failures, widespread cyber incidents, major service-provider outages, labor disruptions, or other comparable events.",
          "The affected party will use reasonable efforts to resume performance as soon as reasonably possible.",
        ],
      },

      {
        heading: "27. Website content and intellectual property",
        body: [
          `Unless otherwise stated, the ${COMPANY_NAME} website, branding, original text, graphics, design elements, source materials, and other website content are owned by or licensed to ${COMPANY_NAME}.`,
          "You may view and use the website for legitimate personal or business purposes, but you may not copy, reproduce, distribute, modify, scrape, republish, sell, or exploit protected content without appropriate permission.",
          "Third-party trademarks, logos, names, and assets remain the property of their respective owners.",
        ],
      },

      {
        heading: "28. External links",
        body: [
          "Our website may link to third-party websites and services. These links are provided for convenience and do not mean that MAKEIT4U endorses or controls the linked service.",
          "We are not responsible for third-party content, availability, security, privacy practices, or transactions.",
        ],
      },

      {
        heading: "29. Changes to services and Terms",
        body: [
          "We may modify, discontinue, or update website features, service offerings, pricing, policies, or these Terms from time to time.",
          "Changes to an already signed project agreement will be handled according to that agreement unless the parties agree otherwise.",
          "Updated Terms will be published on the website with an updated date where appropriate.",
        ],
      },

      {
        heading: "30. Governing law and disputes",
        body: [
          "These Terms are intended to be governed by the laws applicable in India, subject to any mandatory rights or protections available to consumers or other users under applicable law.",
          "Before commencing formal proceedings, the parties should make reasonable efforts to resolve a dispute through good-faith communication.",
          "Any specific court jurisdiction, arbitration procedure, mediation process, or dispute-resolution mechanism applicable to a project should be stated in the relevant written agreement.",
          "INSERT YOUR ACTUAL AGREED JURISDICTION/COURTS HERE BEFORE FINAL PUBLICATION, rather than relying on this general template.",
        ],
      },

      {
        heading: "31. Severability",
        body: [
          "If any provision of these Terms is determined to be invalid, unlawful, or unenforceable, that provision will be interpreted or limited to the extent necessary, and the remaining provisions will continue to apply to the extent permitted by law.",
        ],
      },

      {
        heading: "32. No waiver",
        body: [
          "A failure or delay by either party to enforce a provision of these Terms does not constitute a waiver of that provision or the right to enforce it later.",
        ],
      },

      {
        heading: "33. Entire agreement",
        body: [
          "These Terms, together with any applicable proposal, statement of work, invoice, project confirmation, privacy policy, and other written agreement incorporated into the engagement, form the agreement governing the relevant services.",
          "If there is a conflict between these general Terms and a signed project-specific agreement, the project-specific agreement will generally control for that project.",
        ],
      },

      {
        heading: "34. Contact",
        body: [
          `For questions about these Terms, contact ${COMPANY_NAME} at ${CONTACT_EMAIL}.`,
          // "Business/registered address: [INSERT ACTUAL ADDRESS].",
          // "Phone: [INSERT ACTUAL PHONE NUMBER, IF APPLICABLE].",
        ],
      },

      // {
      //   heading: "35. Effective date",
      //   body: [
      //     "Effective date: [INSERT EFFECTIVE DATE].",
      //     "Last updated: [INSERT LAST UPDATED DATE].",
      //   ],
      // },
    ],
  },
];

export function getLegalDocument(
  slug: string,
): LegalDocument | undefined {
  return legalDocuments.find((doc) => doc.slug === slug);
}