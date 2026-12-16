/** @type {import('next').NextConfig} */
const nextConfig = {
    // Image optimization
    images: {
        formats: ['image/avif', 'image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'plus.unsplash.com',
            },
        ],
    },

    // Redirect short/alternative category slugs to canonical versions
    async redirects() {
        return [
            { source: '/products/living', destination: '/products/living-room', permanent: true },
            { source: '/products/custom', destination: '/products/custom-made', permanent: true },
            { source: '/products/pantry', destination: '/products/pantry-cupboard', permanent: true },
            { source: '/products/stair', destination: '/products/under-staircase-cabinets', permanent: true },
            // Old misspelled URL (still in Google's index) -> correct spelling
            { source: '/products/under-stairbase-cabinets', destination: '/products/under-staircase-cabinets', permanent: true },
            { source: '/products/under-stairbase-cabinets/:id', destination: '/products/under-staircase-cabinets/:id', permanent: true },
            { source: '/products/bedroom-wardrobes', destination: '/products/bedroom', permanent: true },
            { source: '/products/children-furniture', destination: '/products/children', permanent: true },
            // Christmas Sale became Seasonal Offers (keeps ?from=banner and other query strings)
            { source: '/christmas-sale', destination: '/seasonal-offers', permanent: true },
        ];
    },

    // Enable compression
    compress: true,

    // Trailing slash configuration
    trailingSlash: false,

    // Enable experimental features for better performance
    experimental: {
        // optimizeCss: true, // Temporarily disabled due to critters dependency issues
        optimizePackageImports: ['react-icons'],
    },

    // Security headers
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    {
                        key: 'X-DNS-Prefetch-Control',
                        value: 'on'
                    },
                    {
                        key: 'X-Frame-Options',
                        value: 'SAMEORIGIN'
                    },
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff'
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'origin-when-cross-origin'
                    },
                    {
                        key: 'Cross-Origin-Opener-Policy',
                        value: 'same-origin'
                    },
                    {
                        key: 'Content-Security-Policy',
                        value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://vercel.live https://va.vercel-scripts.com https://maps.googleapis.com https://maps.gstatic.com https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://api.emailjs.com https://vercel.live https://vitals.vercel-insights.com https://va.vercel-scripts.com https://maps.googleapis.com https://www.google-analytics.com https://analytics.google.com https://firebase.googleapis.com https://firebaseinstallations.googleapis.com https://connect.facebook.net https://www.facebook.com; frame-src 'self' https://www.google.com https://maps.google.com https://www.youtube.com https://www.facebook.com; object-src 'none'; base-uri 'self'; form-action 'self' https://www.facebook.com;"
                    }
                ]
            },
            // SEO files headers
            {
                source: '/sitemap.xml',
                headers: [
                    {
                        key: 'Content-Type',
                        value: 'application/xml'
                    },
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=86400, s-maxage=86400'
                    }
                ]
            },
            {
                source: '/robots.txt',
                headers: [
                    {
                        key: 'Content-Type',
                        value: 'text/plain'
                    },
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=86400, s-maxage=86400'
                    }
                ]
            },
        ]
    }
};

export default nextConfig;
