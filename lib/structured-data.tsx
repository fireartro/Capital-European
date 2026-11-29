import { siteConfig } from "@/lib/site-config";

type JsonObject = Record<string, unknown>;

function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

function postalAddress(address: string): JsonObject {
  const parts = address.split(",").map((part) => part.trim()).filter(Boolean);

  if (parts.length < 2) {
    return {
      "@type": "PostalAddress",
      streetAddress: address,
      addressCountry: "RO"
    };
  }

  const [locality, ...streetParts] = parts;
  const postalCode = /^\d{6}$/.test(streetParts.at(-1) ?? "") ? streetParts.pop() : undefined;
  return {
    "@type": "PostalAddress",
    streetAddress: streetParts.join(", "),
    addressLocality: locality.replace(/^(?:mun\.|municipiul)\s+/i, ""),
    ...(postalCode ? { postalCode } : {}),
    addressCountry: "RO"
  };
}

function sanitizeJsonLd(data: JsonObject | JsonObject[]) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd({ data }: { data: JsonObject | JsonObject[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(data) }}
    />
  );
}

export function organizationSchema(): JsonObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}#organization`,
    name: siteConfig.name,
    description: siteConfig.description,
    areaServed: { "@type": "Country", name: "România" },
    ...(siteConfig.legal.entityName ? { legalName: siteConfig.legal.entityName } : {}),
    ...(siteConfig.legal.taxId ? { taxID: siteConfig.legal.taxId } : {}),
    ...(/^RO\d+$/i.test(siteConfig.legal.taxId) ? { vatID: siteConfig.legal.taxId.toUpperCase() } : {}),
    ...(siteConfig.legal.registrationNumber ? {
      identifier: {
        "@type": "PropertyValue",
        propertyID: "Registrul Comerțului",
        value: siteConfig.legal.registrationNumber
      }
    } : {}),
    url: siteConfig.url,
    slogan: siteConfig.tagline,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/logo-capital-european-dark.webp"),
      width: 360,
      height: 177
    },
    email: siteConfig.email,
    ...(siteConfig.phoneHref ? { telephone: siteConfig.phoneHref } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.email,
      ...(siteConfig.phoneHref ? { telephone: siteConfig.phoneHref } : {}),
      availableLanguage: ["ro"]
    },
    ...(siteConfig.address ? { address: postalAddress(siteConfig.address) } : {}),
    sameAs: siteConfig.sameAs.length > 0 ? [...siteConfig.sameAs] : undefined,
    knowsAbout: [
      "Fonduri europene",
      "Consultanță fonduri europene",
      "Fonduri nerambursabile pentru firme",
      "Fonduri europene pentru IMM-uri",
      "Fonduri europene pentru ONG-uri",
      "Fonduri europene pentru startup-uri",
      "Verificare eligibilitate și punctaj",
      "Consultanță PNRR",
      "Cereri de finanțare nerambursabilă",
      "Servicii administrative externalizate",
      "Secretariat externalizat",
      "Administrare documente",
      "Înființare firmă",
      "Înființare PFA",
      "Înființare SRL",
      "Back-office externalizat"
    ]
  };
}

export function webSiteSchema(): JsonObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "ro-RO",
    publisher: {
      "@id": `${siteConfig.url}#organization`
    }
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>): JsonObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string | string[];
}): JsonObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    serviceType,
    inLanguage: "ro-RO",
    url: absoluteUrl(path),
    image: absoluteUrl(siteConfig.defaultOgImage),
    provider: {
      "@id": `${siteConfig.url}#organization`
    },
    areaServed: {
      "@type": "Country",
      name: "România"
    }
  };
}
