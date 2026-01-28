import type { PageServerLoad } from './$types';
import type { Athlete } from '$lib/types';
import { fetchAthleteData, type AthleteConfig } from '$lib/services/strava';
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

	if (demoMode || !platform?.env?.RIVALRUN_KV) {
		return {
			zhenya: MOCK_ZHENYA,
			ellz: MOCK_ELLZ,
			demoMode: true
		};
	}

	const { RIVALRUN_KV, STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET } = platform.env;

	const results = await Promise.allSettled([
		fetchAthleteData(RIVALRUN_KV, 'zhenya', ATHLETE_CONFIGS.zhenya, STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET),
		fetchAthleteData(RIVALRUN_KV, 'ellz', ATHLETE_CONFIGS.ellz, STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET)
	]);

	const zhenya: Athlete =
		results[0].status === 'fulfilled' ? results[0].value : MOCK_ZHENYA;
	const ellz: Athlete =
		results[1].status === 'fulfilled' ? results[1].value : MOCK_ELLZ;

	// Track which athletes are using real vs mock data
	const zhenyaConnected = results[0].status === 'fulfilled';
	const ellzConnected = results[1].status === 'fulfilled';

	return {
		zhenya,
		ellz,
		demoMode: false,
		zhenyaConnected,
		ellzConnected
	};
};
