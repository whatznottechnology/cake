import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://happyslices.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Happy Slices | Custom Cakes in Ranaghat, Nadia by Puja Ganguly",
    template: "%s | Happy Slices – Ranaghat Cake Shop",
  },
  description:
    "Order custom-designed birthday, anniversary & celebration cakes handcrafted by Puja Ganguly in Ranaghat, Nadia, West Bengal. 13 premium flavors – Chocolate Truffle, Rasmalai, Red Velvet, Vanilla & more. Eggless & sugar-free options. Home delivery in Ranaghat, Purbanoapara & nearby areas. Call +91 70015 17441.",

  keywords: [
    "custom cake Ranaghat",
    "birthday cake Ranaghat",
    "cake Nadia",
    "home baker Ranaghat",
    "Puja Ganguly cakes",
    "Happy Slices Ranaghat",
    "eggless cake Ranaghat",
    "sugar-free cake Nadia",
    "celebration cake West Bengal",
    "cake delivery Ranaghat",
    "Purbanoapara baker",
    "custom cake Nadia West Bengal",
    "anniversary cake Ranaghat",
    "rasmalai cake",
    "chocolate truffle cake Ranaghat",
  ],

  authors: [{ name: "Puja Ganguly", url: SITE_URL }],
  creator: "Puja Ganguly",
  publisher: "Happy Slices",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: SITE_URL,
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Happy Slices",
    title: "Happy Slices – Custom Cakes in Ranaghat, Nadia",
    description:
      "Handcrafted custom cakes by Puja Ganguly in Ranaghat, Nadia, West Bengal. Birthday, anniversary & celebration cakes with 13 premium flavors. Eggless & sugar-free options. Home delivery available.",
    images: [
      {
        url: "/about/baker1.jpeg",
        width: 1200,
        height: 630,
        alt: "Happy Slices – Custom Cakes by Puja Ganguly, Ranaghat, Nadia",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Happy Slices – Custom Cakes in Ranaghat, Nadia",
    description:
      "Custom birthday & celebration cakes by Puja Ganguly in Ranaghat, Nadia, West Bengal. 13 flavors. Eggless & sugar-free options.",
    images: ["/about/baker1.jpeg"],
  },

  category: "food",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "Happy Slices",
  description:
    "Custom-designed handcrafted cakes by Puja Ganguly in Ranaghat, Nadia, West Bengal. Birthday, anniversary & celebration cakes with 13 premium flavors. Eggless & sugar-free options available.",
  url: SITE_URL,
  telephone: "+917001517441",
  priceRange: "₹₹",
  image: `${SITE_URL}/about/baker1.jpeg`,
  founder: {
    "@type": "Person",
    name: "Puja Ganguly",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Purbanoapara",
    addressLocality: "Ranaghat",
    addressRegion: "West Bengal",
    postalCode: "741201",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 23.1764,
    longitude: 88.5614,
  },
  areaServed: [
    { "@type": "City", name: "Ranaghat" },
    { "@type": "AdministrativeArea", name: "Nadia" },
    { "@type": "State", name: "West Bengal" },
  ],
  servesCuisine: ["Cakes", "Eggless Cakes", "Custom Cakes", "Designer Cakes"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Custom Cake Flavors",
    itemListElement: [
      "Chocolate Truffle",
      "Vanilla",
      "Red Velvet",
      "Rasmalai",
      "Butterscotch",
      "Black Forest",
      "Sugar-Free",
    ].map((flavor) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Product", name: flavor },
    })),
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+917001517441",
    contactType: "customer service",
    availableLanguage: ["Bengali", "Hindi", "English"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${outfit.variable} ${jakarta.variable} h-full antialiased light`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-full bg-[#FFF8F3] text-[#2D2320] font-sans selection:bg-[#FF4769]/20 selection:text-[#FF4769]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}



