
import "/public/assets/vendor/bootstrap/css/bootstrap.min.css";
import "/public/assets/vendor/bootstrap-icons/bootstrap-icons.css";
import "/public/assets/vendor/aos/aos.css";
import "/public/assets/vendor/glightbox/css/glightbox.min.css";
import "/public/assets/vendor/swiper/swiper-bundle.min.css";
import "/public/assets/css/main.css";
import { Geist, Geist_Mono } from "next/font/google";
import CustomHead from "@/Components/customHead";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Best Web Developer in Hoshiarpur | Harjinder Kumar - MERN Stack Expert",
  description:
    "Looking for the best web developer in Hoshiarpur? Harjinder Kumar specializes in MERN stack, React, Node.js, and modern web solutions. Expert in creating SEO-friendly, high-performance websites.",
  keywords: [
    "best web developer in Hoshiarpur",
    "web developer Hoshiarpur",
    "freelance web developer Hoshiarpur",
    "React developer in Hoshiarpur",
    "MERN stack developer Hoshiarpur",
    "website designer Hoshiarpur",
    "custom website development Hoshiarpur",
    "hire web developer Hoshiarpur",
    "frontend developer Hoshiarpur",
    "backend developer Hoshiarpur",
    "Harjinder Kumar web developer",
    "Harjinder Hoshiarpur",
    "Harjinder Kumar Hoshiarpur",
    "professional web developer Hoshiarpur",
    "SEO web developer Hoshiarpur",
    "portfolio website developer Hoshiarpur",
  ],
  openGraph: {
    title: "Best Web Developer in Hoshiarpur | Harjinder Kumar",
    description:
      "Hire Harjinder Kumar, a top-rated web developer in Hoshiarpur skilled in MERN stack, React, and Node.js for building modern, responsive, and SEO-friendly websites.",
    url: "https://harjinder.online",
    siteName: "Harjinder Kumar - Web Developer",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Web Developer in Hoshiarpur | Harjinder Kumar",
    description:
      "Get your professional website built by Harjinder Kumar — expert in MERN stack, React, and full-stack development in Hoshiarpur.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <CustomHead />
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}

        <Script src="/assets/vendor/bootstrap/js/bootstrap.bundle.min.js"></Script>
        <Script src="/assets/vendor/php-email-form/validate.js"></Script>
        <Script src="/assets/vendor/aos/aos.js"></Script>
        <Script src="/assets/vendor/typed.js/typed.umd.js"></Script>
        <Script src="/assets/vendor/purecounter/purecounter_vanilla.js"></Script>
        <Script src="/assets/vendor/waypoints/noframework.waypoints.js"></Script>
        <Script src="/assets/vendor/isotope-layout/isotope.pkgd.min.js"></Script>
        <Script src="/assets/vendor/imagesloaded/imagesloaded.pkgd.min.js"></Script>
        <Script src="/assets/vendor/glightbox/js/glightbox.min.js"></Script>
        <Script src="/assets/vendor/swiper/swiper-bundle.min.js"></Script>
        <Script src="/assets/js/main.js"></Script>
      </body>
    </html>
  );
}
