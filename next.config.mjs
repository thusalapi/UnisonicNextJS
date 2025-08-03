/** @type {import('next').NextConfig} */
const nextConfig = {
    // Image optimization
    images: {
        formats: ['image/avif', 'image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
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

    // Redirects for common URL variations
    async redirects() {
        return [
            // Old HTML site redirects - specific first
            {
                source: '/index.html',
                destination: '/',
                permanent: true,
            },
            {
                source: '/home.html',
                destination: '/',
                permanent: true,
            },
            {
                source: '/about.html',
                destination: '/about',
                permanent: true,
            },
            {
                source: '/contact.html',
                destination: '/contact',
                permanent: true,
            },
            {
                source: '/services.html',
                destination: '/services',
                permanent: true,
            },
            {
                source: '/products.html',
                destination: '/products',
                permanent: true,
            },
            // Category redirects for common variations
            {
                source: '/products/pantry',
                destination: '/products/pantry-cupboard',
                permanent: true,
            },
            {
                source: '/products/pantry_cupboard',
                destination: '/products/pantry-cupboard',
                permanent: true,
            },
            {
                source: '/products/living',
                destination: '/products/living-room',
                permanent: true,
            },
            {
                source: '/products/living_room',
                destination: '/products/living-room',
                permanent: true,
            },
            {
                source: '/products/stair',
                destination: '/products/under-staircase-cabinets',
                permanent: true,
            },
            {
                source: '/products/custom',
                destination: '/products/custom-made',
                permanent: true,
            },
            // Simple path redirects
            {
                source: '/home',
                destination: '/',
                permanent: true,
            },
            {
                source: '/index',
                destination: '/',
                permanent: true,
            },
            // Handle www redirects (only if www is used)
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'www.unisonic.lk',
                    },
                ],
                destination: 'https://unisonic.lk/:path*',
                permanent: true,
            },
        ];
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
                        value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://vercel.live https://va.vercel-scripts.com https://maps.googleapis.com https://maps.gstatic.com https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://vercel.live https://vitals.vercel-insights.com https://va.vercel-scripts.com https://maps.googleapis.com https://www.google-analytics.com https://analytics.google.com https://firebase.googleapis.com https://firebaseinstallations.googleapis.com; frame-src 'self' https://www.google.com https://maps.google.com https://www.youtube.com; object-src 'none'; base-uri 'self'; form-action 'self';"
                    }
                ]
            },
            // SEO-specific headers for crawlers
            {
                source: '/sitemap.xml',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=86400, s-maxage=86400'
                    },
                    {
                        key: 'Content-Type',
                        value: 'application/xml'
                    }
                ]
            },
            {
                source: '/robots.txt',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=86400, s-maxage=86400'
                    },
                    {
                        key: 'Content-Type',
                        value: 'text/plain'
                    }
                ]
            }
        ]
    }
};

export default nextConfig;
