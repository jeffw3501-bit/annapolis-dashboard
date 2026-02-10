import { NextResponse } from 'next/server';
import axios from 'axios';
import * as cheerio from 'cheerio';

export async function GET() {
    try {
        const url = 'https://dnr.maryland.gov/fisheries/pages/fishingreport/index.aspx';
        const response = await axios.get(url);
        const $ = cheerio.load(response.data);

        // This selector might need adjustment based on actual page structure
        // Common pattern for DNR reports is a "Weekly Fishing Report" header and then sections
        // We'll try to grab the first paragraph or specific sections if identifiable.

        // Based on typical SharePoint sites like DNR, content is in a specific content zone.
        // Let's grab the main article content.

        // Attempt to find the main report container. 
        // Usually inside some 'ms-rtestate-field' div or similar.
        // For now, let's grab the text under "Freshwater" and "Chesapeake Bay" headers if present.
        // Or just the main intro text.

        // Better strategy for a dashboard: Get the report date and the headline.

        const title = $('h1').first().text().trim() || 'MD Fishing Report';
        // Clean up title if it has extra whitespace
        const cleanTitle = title.replace(/\s+/g, ' ');

        let summary = '';

        // Naive scraping: grab the first few paragraphs of the main content area
        // This selector is a guess for SharePoint wikipage content
        const contentArea = $('#ctl00_PlaceHolderMain_ctl00__ControlWrapper_RichHtmlField');
        if (contentArea.length > 0) {
            summary = contentArea.find('p').first().text().trim();
        } else {
            // Fallback: look for generic content div
            summary = $('div.ms-rtestate-field').first().text().trim();
        }

        // Truncate if too long
        if (summary.length > 300) {
            summary = summary.substring(0, 300) + '...';
        }

        return NextResponse.json({
            title: cleanTitle,
            summary: summary,
            link: url
        });

    } catch (error) {
        console.error('Fishing Report Scraper Error:', error);
        return NextResponse.json({ error: 'Failed to fetch fishing report' }, { status: 500 });
    }
}
