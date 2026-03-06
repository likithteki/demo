import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nexacoreitsol.com';

    // Core static routes
    const routes = [
        '',
        '/about',
        '/services',
        '/contact',
        '/careers',
        '/blog'
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    // Service specific routes
    const serviceRoutes = [
        '/services/soc',
        '/services/noc',
        '/services/m365',
        '/services/vapt',
        '/services/vapt/webapp-pentesting',
        '/services/vapt/mobile-pentesting',
        '/services/vapt/api-pentesting',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.9,
    }));

    // In a real production app, you would also fetch dynamic blog slugs here
    // and map them to the sitemap array.

    return [...routes, ...serviceRoutes];
}
