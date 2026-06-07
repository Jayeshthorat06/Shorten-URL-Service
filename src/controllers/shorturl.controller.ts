import { Request, Response } from 'express';
import { createShortURL, getShortURL } from '../services/url.service';

export async function shortenURL(
    req: Request,
    res: Response
) {
    try {
        const { url } = req.body;

        const result = await createShortURL(url);

        return res.status(200).json({
            success: true,
            shortUrl: `http://localhost:3000/${result.short_url}`
        });

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export async function redirectshortenURL(
    req: Request,
    res: Response
): Promise<Response | void> {
    try {
        const { code } = req.params;

        const url = await getShortURL(code as string);

        if (!url) {
            return res.status(404).json({
                success: false,
                message: 'Short URL not found'
            });
        }

        return res.redirect(url.url);

    } catch (error: any) {
        console.error('Redirect Error:', error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}