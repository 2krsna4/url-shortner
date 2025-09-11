import ShortUrl from "../model/shorturlmodel.js";

// Function to save a new short URL to the database
export async function saveShortUrl(urlData) {
    const newShortUrl = new ShortUrl(urlData);  //this urlData is a json file eg:{full:.., shorturl:..,click:..}  what we are doing is creating this document in memory using the mongo db model
    await newShortUrl.save();
    return newShortUrl; // Return the saved document
}

// Function to find a short URL by its full URL (optional, for future use)
export async function findShortUrlByFullUrl(fullUrl) {
    return await ShortUrl.findOne({ fullUrl });
}

// Function to find a short URL by its short code (optional, for future use)
export async function findShortUrlByShortCode(shortUrl) {
    return await ShortUrl.findOne({ shortUrl });
}

//for get req:

export async function findUrlById(id) {
    try {
        return await ShortUrl.findOne({ shortUrl: id });
    } catch (error) {
        console.error('Error finding URL:', error);
        throw error;
    }
}

