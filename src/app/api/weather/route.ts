import { NextResponse } from 'next/server';
import axios from 'axios';

const cheerio = require('cheerio');

export async function GET() {
    try {
        // 1. Get grid points for 38.29,-76.63 (Leonardtown)
        // Cached response: https://api.weather.gov/points/38.29,-76.63 -> LWX/108,35
        const gridId = 'LWX';
        const gridX = 114;
        const gridY = 46;

        // 2. Fetch forecast from NWS (critical) and JB Weather (optional)
        const forecastUrl = `https://api.weather.gov/gridpoints/${gridId}/${gridX},${gridY}/forecast`;
        const hourlyUrl = `https://api.weather.gov/gridpoints/${gridId}/${gridX},${gridY}/forecast/hourly`;
        const jbUrl = 'https://jbweather.net/forecast/';

        // Fetch NWS data first (critical)
        // Note: NWS often fails too, so we should arguably handle everything gracefully, 
        // but for now let's prioritize unblocking the user's 500 implementation error.
        const [forecastRes, hourlyRes] = await Promise.all([
            axios.get(forecastUrl, { headers: { 'User-Agent': 'LeonardtownDashboard/1.0' } }),
            axios.get(hourlyUrl, { headers: { 'User-Agent': 'LeonardtownDashboard/1.0' } })
        ]);

        const currentPeriod = hourlyRes.data.properties.periods[0];

        // Attempt to fetch JB Weather (optional)
        let jbForecast = '';
        try {
            const jbRes = await axios.get(jbUrl, {
                headers: { 'User-Agent': 'LeonardtownDashboard/1.0' },
                timeout: 3000 // 3s timeout
            });
            const $ = cheerio.load(jbRes.data);
            $('h1').each((i: number, el: any) => {
                if ($(el).text().includes('Latest 7 Day Forecast')) {
                    jbForecast = $(el).next('p').text().trim();
                }
            });
            if (!jbForecast) {
                jbForecast = $('h2:contains("Forecast")').nextAll('p').first().text().trim();
            }
        } catch (err) {
            console.warn('JB Weather Scrape Failed:', err);
            // Continue without JB data
        }

        return NextResponse.json({
            temp: currentPeriod.temperature,
            unit: currentPeriod.temperatureUnit,
            shortForecast: currentPeriod.shortForecast,
            detailedForecast: jbForecast || forecastRes.data.properties.periods[0].detailedForecast, // Use JB if available, else NWS
            precipitationChance: currentPeriod.probabilityOfPrecipitation?.value || 0,
            icon: currentPeriod.icon,
            source: jbForecast ? 'JB Weather' : 'NWS'
        });
    } catch (error) {
        console.error('Weather API Error:', error);
        return NextResponse.json({ error: 'Failed to fetch weather' }, { status: 500 });
    }
}
