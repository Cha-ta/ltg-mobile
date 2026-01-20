export default function LocalBusinessJsonLd() {
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: "Lunas Tax Group",
    url: "https://lunastaxgroup.com",
    telephone: "+1-209-470-1134",
    email: "Lunasgroup1@gmail.com",
    image: "https://lunastaxgroup.com/favicon.ico",
    address: {
    "@type": "PostalAddress",
    streetAddress: "2087 Grand Canal Blvd Ste 10",
    addressLocality: "Stockton",
    addressRegion: "CA",
    postalCode: "95207",
    addressCountry: "US",
    },
    geo: {
    "@type": "GeoCoordinates",
    latitude: 37.985887211373786, 
    longitude: -121.3318668601206, 
    },
    openingHoursSpecification: [
    {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
    },
      // add Saturday/Sunday if applicable
    ],
    sameAs: [
    "https://www.instagram.com/lunastaxgroup/",
    "https://www.yelp.com/biz/lunas-group-stockton?osq=Lunas+Tax+Group&override_cta=Ask+for+information",
      // add Facebook/Google Business Profile URL if you want
    ],
    areaServed: {
    "@type": "AdministrativeArea",
    name: "Stockton, CA",
    },
};

return (
    <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
);
}
