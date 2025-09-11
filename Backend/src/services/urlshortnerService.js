import generateNanoId from  '../utility/nanoid.js';
import { saveShortUrl, findUrlById, findShortUrlByShortCode } from '../doa/mongoDoa.js';

// Helper to ensure URL is valid
function ensureValidUrl(url) {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        return `https://${url}`;
    }
    return url;
}

export const createShortUrlWithoutUser = async (url) => {
    const shortUrl = generateNanoId(7);
    if (!shortUrl) throw new Error("Short URL not generated");
    const formattedUrl = ensureValidUrl(url);
    await saveShortUrl({
        fullUrl: formattedUrl,
        shortUrl,
        createdAt: new Date(),
        clicks: 0
    });
    return shortUrl;
};

export const createShortUrlWithUser = async (url, userId, slug = null) => {
    const shortUrl = slug || generateNanoId(7);
    if (slug) {
        const exists = await findShortUrlByShortCode(slug);
        if (exists) throw new Error("This custom url already exists");
    }
    const formattedUrl = ensureValidUrl(url);
    await saveShortUrl({
        fullUrl: formattedUrl,
        shortUrl,
        user: userId,
        createdAt: new Date(),
        clicks: 0
    });
    return shortUrl;
};

export async function getUrlByShortId(id) {
    const url = await findUrlById(id);
    if (!url) {
        return null;
    }
    return url;
}