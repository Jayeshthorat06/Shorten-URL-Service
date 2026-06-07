import URL from '../models/url.model';
import { Base62 } from '../utils/base62';
import { getNextSequence } from './counter.service';

export async function createShortURL(
    longUrl: string
) {
    // Optional duplicate check
    const existing = await URL.findOne({
        url: longUrl
    });

    if (existing) {
        return existing;
    }

    const urlId = await getNextSequence('url_sequence');

    const shortCode = Base62.encode(urlId);

    const savedURL = await URL.create({
        urlId,
        url: longUrl,
        short_url: shortCode
    });

    return savedURL;
}

export async function getShortURL(codeUrl: string) {
    return await URL.findOne({
        short_url: codeUrl
    }).lean();
}