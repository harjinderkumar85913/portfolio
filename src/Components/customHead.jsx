import Head from "next/head";

export default function CustomHead() {
    const schemaData = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Harjinder Kumar",
        "jobTitle": "Web Developer",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Hoshiarpur",
            "addressRegion": "Punjab",
            "addressCountry": "India"
        },
        "url": "https://harjinder.online",
        "sameAs": [
            "https://github.com/harjinderkumar"
        ]
    };

    return (
        <Head>
            {/* ✅ Basic Meta */}
            <title>Best Web Developer in Hoshiarpur | Harjinder Kumar</title>
            <meta
                name="description"
                content="Hire Harjinder Kumar — the best web developer in Hoshiarpur, expert in MERN Stack, React, Node.js, and SEO-friendly website development."
            />
            <meta
                name="keywords"
                content="best web developer in Hoshiarpur, Harjinder Kumar, web developer Hoshiarpur, MERN stack developer Hoshiarpur, React developer, website designer Hoshiarpur, full stack developer, freelance web developer Hoshiarpur, Node.js developer, SEO-friendly web developer"
            />
            <meta name="author" content="Harjinder Kumar" />
            <meta name="robots" content="index, follow" />
            <meta name="language" content="English" />

            {/* ✅ Open Graph for Social Media */}
            <meta property="og:title" content="Best Web Developer in Hoshiarpur | Harjinder Kumar" />
            <meta
                property="og:description"
                content="Looking for a professional web developer in Hoshiarpur? Contact Harjinder Kumar, an expert in MERN stack, React, and full-stack development."
            />
            <meta property="og:url" content="https://harjinder.online" />
            <meta property="og:type" content="website" />
            <meta property="og:locale" content="en_IN" />
            <meta property="og:site_name" content="Harjinder Kumar - Web Developer" />

            {/* ✅ Twitter Meta */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content="Best Web Developer in Hoshiarpur | Harjinder Kumar" />
            <meta
                name="twitter:description"
                content="Hire Harjinder Kumar, top web developer in Hoshiarpur, expert in MERN stack, React, and SEO-friendly web design."
            />

            {/* ✅ Canonical URL */}
            <link rel="canonical" href="https://harjinder.online" />

            {/* ✅ Favicon & Fonts */}
            <link href="assets/img/favicon.png" rel="icon" />
            <link href="assets/img/apple-touch-icon.png" rel="apple-touch-icon" />
            <link href="https://fonts.googleapis.com" rel="preconnect" />
            <link href="https://fonts.gstatic.com" rel="preconnect" crossOrigin="" />
            <link
                href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&family=Ubuntu:wght@300;400;500;700&family=Nunito:wght@300;400;600;700;900&display=swap"
                rel="stylesheet"
            />

            {/* ✅ Vendor CSS Files */}
            <link href="assets/vendor/bootstrap/css/bootstrap.min.css" rel="stylesheet" />
            <link href="assets/vendor/bootstrap-icons/bootstrap-icons.css" rel="stylesheet" />
            <link href="assets/vendor/aos/aos.css" rel="stylesheet" />
            <link href="assets/vendor/glightbox/css/glightbox.min.css" rel="stylesheet" />
            <link href="assets/vendor/swiper/swiper-bundle.min.css" rel="stylesheet" />
            <link href="assets/css/main.css" rel="stylesheet" />

            {/* ✅ JSON-LD Schema for Google */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
            />
        </Head>
    );
}
