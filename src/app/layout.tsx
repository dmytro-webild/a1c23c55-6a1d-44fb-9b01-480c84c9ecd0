import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'TLT - The Last Tribe | Authentic Pakistani Restaurant Gujranwala',
  description: 'Experience the rich flavors of Pakistani cuisine at TLT - The Last Tribe, Gujranwala\'s top-rated dining destination. Enjoy signature dishes, elegant ambiance, and exceptional hospitality.',
  keywords: ["Pakistani restaurant, Gujranwala, TLT, The Last Tribe, authentic cuisine, fine dining, traditional food, restaurant, menu, reservations"],
  openGraph: {
    "title": "TLT - The Last Tribe | Authentic Pakistani Restaurant Gujranwala",
    "description": "Experience the rich flavors of Pakistani cuisine at TLT - The Last Tribe, Gujranwala's top-rated dining destination. Enjoy signature dishes, elegant ambiance, and exceptional hospitality.",
    "url": "https://www.tlt-lasttribe.com",
    "siteName": "TLT - The Last Tribe",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/restaurant-table-private-room-with-fireplace-wooden-ceilings-brick-walls_140725-8458.jpg",
        "alt": "Elegant entrance of TLT - The Last Tribe restaurant"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "TLT - The Last Tribe | Authentic Pakistani Restaurant Gujranwala",
    "description": "Experience the rich flavors of Pakistani cuisine at TLT - The Last Tribe, Gujranwala's top-rated dining destination. Enjoy signature dishes, elegant ambiance, and exceptional hospitality.",
    "images": [
      "http://img.b2bpic.net/free-photo/restaurant-table-private-room-with-fireplace-wooden-ceilings-brick-walls_140725-8458.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"]
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
