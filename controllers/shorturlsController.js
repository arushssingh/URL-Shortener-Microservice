import Url from '../models/Url.js';
import Click from '../models/Click.js';
import { nanoid } from 'nanoid';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const HOST = process.env.HOST;
const GEO_API = process.env.GEO_API;

export async function createShortUrl(req, res) {
    try {
        const { url, validity, shortcode } = req.body;

        if (!url || !/^https?:\/\/.+\..+/.test(url)) {
            return res.status(400).json({ error: 'Invalid URL format' });
        }

        let code = shortcode || nanoid(6);
        if (!/^[a-zA-Z0-9]{4,10}$/.test(code)) {
            return res.status(400).json({ error: 'Shortcode must be 4-10 alphanumeric characters' });
        }

        const exists = await Url.findOne({ shortcode: code });
        if (exists) {
            return res.status(409).json({ error: 'Shortcode already in use' });
        }

        const expiryDate = new Date(Date.now() + ((validity || 30) * 60 * 1000));

        const newUrl = new Url({
            shortcode: code,
            originalUrl: url,
            expiry: expiryDate
        });
        await newUrl.save();

        res.status(201).json({
            shortLink: `${HOST}/${code}`,
            expiry: expiryDate.toISOString()
        });

    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
}

export async function redirectShortUrl(req, res) {
    try {
        const { shortcode } = req.params;
        const record = await Url.findOne({ shortcode });

        if (!record) return res.status(404).json({ error: 'Shortcode not found' });
        if (new Date() > record.expiry) return res.status(410).json({ error: 'Short link expired' });

        record.clicks += 1;
        await record.save();

        let location = 'Unknown';
        try {
            const geoRes = await axios.get(`${GEO_API}/${req.ip}/country_name`);
            location = geoRes.data || 'Unknown';
        } catch {}

        const click = new Click({
            shortcode,
            referrer: req.get('referer') || null,
            location
        });
        await click.save();

        res.redirect(record.originalUrl);

    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
}

export async function getStats(req, res) {
    try {
        const { shortcode } = req.params;
        const record = await Url.findOne({ shortcode });
        if (!record) return res.status(404).json({ error: 'Shortcode not found' });

        const clicks = await Click.find({ shortcode });

        res.json({
            originalUrl: record.originalUrl,
            createdAt: record.createdAt,
            expiry: record.expiry,
            totalClicks: record.clicks,
            clickData: clicks.map(c => ({
                timestamp: c.timestamp,
                referrer: c.referrer,
                location: c.location
            }))
        });

    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
}