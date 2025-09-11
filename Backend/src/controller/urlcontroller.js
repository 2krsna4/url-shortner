import wrapAsync from '../utility/wrapAsync.js';
import { createShortUrlWithUser, createShortUrlWithoutUser, getUrlByShortId } from '../services/urlshortnerService.js';

const createShortUrl = wrapAsync(async (req, res) => {
    const data = req.body;
    let shortUrl;
    if (req.user) {
        shortUrl = await createShortUrlWithUser(data.url, req.user._id, data.slug);
    } else {
        shortUrl = await createShortUrlWithoutUser(data.url);
    }
    res.status(200).json({ shortUrl: process.env.APP_URL + '/' + shortUrl });
});


// const urlshortController = async (req, res) => {
//     try {
//         const { url } = req.body;
//         if (!url) {
//             return res.status(400).json({ error: 'URL is required' });
//         }

//         // Create short URL
//         const shortUrl = await urlShortenerService(url);
        
//         // Return response with properly formatted URL
//         res.status(201).json({
//             fullUrl: shortUrl.fullUrl,
//             shortUrl: `http://localhost:3000/${shortUrl.shortUrl}`
//         });
//     } catch (error) {
//         console.error('Error creating short URL:', error);
//         res.status(500).json({ error: 'Failed to create short URL' });
//     }
// };


//this for get request controller
const getUrlController = async (req, res) => {
    const { id } = req.params;
    try {
        const url = await getUrlByShortId(id);
        
        if (!url) {
            return res.status(404).json({ error: 'URL not found' });
        }

        // Increment clicks (optional)
        url.clicks += 1;
        await url.save();

        // Redirect to the full URL
        return res.redirect(url.fullUrl);
    } catch (error) {
        console.error('Error retrieving URL:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
};

export { createShortUrl, getUrlController };
