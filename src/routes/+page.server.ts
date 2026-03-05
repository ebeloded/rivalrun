import type { PageServerLoad } from './$types';
import {
	fetchAthleteData,
	fetchAthleteDataFromAccessToken,
	fetchAthleteDataWithRefreshToken,
	type AthleteConfig
} from '$lib/services/strava';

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

export const load: PageServerLoad = async ({ platform }) => {
	if (!platform?.env) {
		throw new Error('Platform environment not available');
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

	if (!RIVALRUN_KV || !STRAVA_CLIENT_ID || !STRAVA_CLIENT_SECRET) {
		throw new Error('Missing required Strava configuration for Zhenya');
	}

	const zhenya = await fetchAthleteData(
		RIVALRUN_KV,
		'zhenya',
		ATHLETE_CONFIGS.zhenya,
		STRAVA_CLIENT_ID,
		STRAVA_CLIENT_SECRET
	);

	const ellzAthleteIdRaw = ELLZ_STRAVA_ATHLETE_ID;
	const ellzAthleteId =
		ellzAthleteIdRaw && Number.isFinite(Number(ellzAthleteIdRaw))
			? Number(ellzAthleteIdRaw)
			: undefined;

	let ellz;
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
	} else if (ELLZ_STRAVA_ACCESS_TOKEN) {
		ellz = await fetchAthleteDataFromAccessToken(
			ELLZ_STRAVA_ACCESS_TOKEN,
			ATHLETE_CONFIGS.ellz,
			ellzAthleteId
		);
	} else {
		throw new Error('Missing required Strava configuration for Ellz');
	}

	return {
		zhenya,
		ellz
	};
};
