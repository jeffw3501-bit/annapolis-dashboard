import { NextResponse } from 'next/server';
import axios from 'axios';

export async function GET() {
    try {
        // Solomons Island Station ID: 8577330
        const stationId = '8577330';

        // Get predictions for today and tomorrow to cover next 24h
        // api.tidesandcurrents.noaa.gov/api/prod/datagetter?date=today&station=8577330&product=predictions&datum=MLLW&time_zone=lst_ldt&units=english&interval=h&application=web_services&format=json

        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const formatDate = (date: Date) => date.toISOString().split('T')[0].replace(/-/g, '');

        const beginDate = formatDate(today);
        const endDate = formatDate(tomorrow);

        const url = `https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?begin_date=${beginDate}&end_date=${endDate}&station=${stationId}&product=predictions&datum=MLLW&time_zone=lst_ldt&units=english&interval=h&application=LeonardtownDashboard&format=json`;

        const response = await axios.get(url);

        if (response.data.error) {
            throw new Error(response.data.error.message);
        }

        return NextResponse.json({
            predictions: response.data.predictions
        });

    } catch (error) {
        console.error('Tides API Error:', error);
        return NextResponse.json({ error: 'Failed to fetch tides' }, { status: 500 });
    }
}
