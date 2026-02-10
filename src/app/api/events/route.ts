import { NextResponse } from 'next/server';
import axios from 'axios';
import * as cheerio from 'cheerio';
import https from 'https';

// Axios instance with relaxed SSL for some older gov/local sites if needed
const agent = new https.Agent({
    rejectUnauthorized: false
});

interface EventItem {
    title: string;
    date: string;
    location: string;
    link: string;
    source: string;
}

async function scrapeVisitStMarys(): Promise<EventItem[]> {
    try {
        const url = 'https://www.visitstmarysmd.com/events/';
        const response = await axios.get(url, {
            headers: { 'User-Agent': 'LeonardtownDashboard/1.0' }
        });
        const $ = cheerio.load(response.data);
        const events: EventItem[] = [];

        // Updated selectors based on common structure for this site type
        // They often use .event-card or similar.
        // Let's look for general article or card classes if specific ones fail.
        $('.event-card, .listing-card').each((i, el) => {
            if (i > 5) return;
            const title = $(el).find('h3, .title').text().trim();
            const link = $(el).find('a').attr('href') || '#';
            const date = $(el).find('.date, .time').text().replace(/\s+/g, ' ').trim();
            const location = "St. Mary's County"; // Default if specific loc unavailable

            if (title) {
                events.push({
                    title,
                    date,
                    location,
                    link: link.startsWith('http') ? link : `https://www.visitstmarysmd.com${link}`,
                    source: 'Visit St. Marys'
                });
            }
        });
        return events;
    } catch (e) {
        console.error("VisitStMarys Scrape Error", e);
        return [];
    }
}

async function scrapeSomd(): Promise<EventItem[]> {
    try {
        const url = 'https://www.somd.com/calendar/';
        const response = await axios.get(url, {
            headers: { 'User-Agent': 'LeonardtownDashboard/1.0' },
            httpsAgent: agent
        });
        const $ = cheerio.load(response.data);
        const events: EventItem[] = [];

        // SOMD.com uses a table structure. We need to find the specific layout.
        // Often links are in <td> tags with query params.
        $('a[href*="view_item"]').each((i, el) => {
            if (i > 10) return;
            const title = $(el).text().trim();
            const link = $(el).attr('href') || '#';

            // SOMD calendar links are often relative
            const fullLink = link.startsWith('http') ? link : `https://www.somd.com/calendar/${link}`;

            if (title.length > 5) { // Filter out small links like "View"
                events.push({
                    title,
                    date: "Check Link", // Hard to parse detailed date from just the link text in monthly view
                    location: "Southern MD",
                    link: fullLink,
                    source: 'SOMD.com'
                });
            }
        });

        return events;
    } catch (e) {
        console.error("SOMD Scrape Error", e);
        return [];
    }
}

export async function GET() {
    try {
        const [stMarysEvents, somdEvents] = await Promise.all([
            scrapeVisitStMarys(),
            scrapeSomd()
        ]);

        // Merge and deduplicate based on title substring
        const allEvents = [...stMarysEvents, ...somdEvents];
        const uniqueEvents: EventItem[] = [];
        const seenTitles = new Set();

        for (const evt of allEvents) {
            const normalizedTitle = evt.title.toLowerCase().substring(0, 15); // Simple dedup key
            if (!seenTitles.has(normalizedTitle)) {
                seenTitles.add(normalizedTitle);
                uniqueEvents.push(evt);
            }
        }

        return NextResponse.json({
            events: uniqueEvents.slice(0, 20) // Limit total
        });

    } catch (error) {
        console.error('Events Scraper Error:', error);
        return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
    }
}
