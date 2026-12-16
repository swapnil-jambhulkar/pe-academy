const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Norland Academy",
  url: "https://norlandacademy.com",
  email: "admissions@norlandacademy.com",
  description:
    "Six-week Private Equity Technical Bootcamp for students and early-career candidates. Twelve-week GCPE. Forty-eight week PGP.",
  parentOrganization: {
    "@type": "Organization",
    name: "Stator Capital",
  },
};

export default function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  );
}
