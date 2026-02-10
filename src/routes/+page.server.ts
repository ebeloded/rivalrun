import type { PageServerLoad } from './$types';
import type { Athlete } from '$lib/types';
import {
	fetchAthleteData,
	fetchAthleteDataFromAccessToken,
	fetchAthleteDataWithRefreshToken,
	type AthleteConfig
} from '$lib/services/strava';
import { MOCK_ZHENYA, MOCK_ELLZ } from '$lib/data/mock';

const ATHLETE_CONFIGS: Record<string, AthleteConfig> = {
	zhenya: {
		id: 'zhenya',
		name: 'Zhenya',
		nickname: 'The Red Rocket',
		tagline: "You're going down (in pace)!",
		theme: 'red',
		avatar: '/assets/zhenya.png'
	},
	ellz: {
		id: 'ellz',
		name: 'Ellz',
		nickname: 'Green Machine',
		tagline: 'See you at the finish!',
		theme: 'green',
		avatar: '/assets/ellz.png'
	}
};

export const load: PageServerLoad = async ({ platform, url }) => {
	const demoMode = url.searchParams.get('demo') === 'true';

	if (demoMode || !platform?.env) {
		return {
			zhenya: MOCK_ZHENYA,
			ellz: MOCK_ELLZ,
			demoMode: true,
			zhenyaConnected: false,
			ellzConnected: false,
			ellzUsingMockData: true
		};
	}

	const {
		RIVALRUN_KV,
		STRAVA_CLIENT_ID,
		STRAVA_CLIENT_SECRET,
		ELLZ_STRAVA_ACCESS_TOKEN,
		ELLZ_STRAVA_CLIENT_ID,
		ELLZ_STRAVA_CLIENT_SECRET,
		ELLZ_STRAVA_REFRESH_TOKEN,
		ELLZ_STRAVA_ATHLETE_ID
	} = platform.env;

	let zhenya: Athlete = MOCK_ZHENYA;
	let zhenyaConnected = false;
	if (RIVALRUN_KV && STRAVA_CLIENT_ID && STRAVA_CLIENT_SECRET) {
		try {
			zhenya = await fetchAthleteData(
				RIVALRUN_KV,
				'zhenya',
				ATHLETE_CONFIGS.zhenya,
				STRAVA_CLIENT_ID,
				STRAVA_CLIENT_SECRET
			);
			zhenyaConnected = true;
		} catch (error) {
			console.error('Failed to fetch Zhenya data, falling back to mock data', error);
		}
	}

	// Ellz uses a separate Strava app/token flow (no OAuth callback in this app).
	let ellz: Athlete = MOCK_ELLZ;
	let ellzConnected = false;

	const ellzAthleteIdRaw = ELLZ_STRAVA_ATHLETE_ID;
	const ellzAthleteId =
		ellzAthleteIdRaw && Number.isFinite(Number(ellzAthleteIdRaw))
			? Number(ellzAthleteIdRaw)
			: undefined;

	try {
		if (
			ELLZ_STRAVA_CLIENT_ID &&
			ELLZ_STRAVA_CLIENT_SECRET &&
			ELLZ_STRAVA_REFRESH_TOKEN
		) {
			ellz = await fetchAthleteDataWithRefreshToken(
				ATHLETE_CONFIGS.ellz,
				ELLZ_STRAVA_CLIENT_ID,
				ELLZ_STRAVA_CLIENT_SECRET,
				ELLZ_STRAVA_REFRESH_TOKEN,
				ellzAthleteId
			);
			ellzConnected = true;
		} else if (ELLZ_STRAVA_ACCESS_TOKEN) {
			ellz = await fetchAthleteDataFromAccessToken(
				ELLZ_STRAVA_ACCESS_TOKEN,
				ATHLETE_CONFIGS.ellz,
				ellzAthleteId
			);
			ellzConnected = true;
		}
	} catch (error) {
		console.error('Failed to fetch Ellz data from separate Strava app/token, falling back to mock data', error);
	}

	return {
		zhenya,
		ellz,
		demoMode: false,
		zhenyaConnected,
		ellzConnected,
		ellzUsingMockData: !ellzConnected
	};
};
