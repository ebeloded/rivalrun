import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getStravaAuthUrl } from '$lib/services/strava';

export const GET: RequestHandler = async ({ url, platform }) => {
	if (!platform?.env?.STRAVA_CLIENT_ID) {
		return new Response('Strava not configured', { status: 500 });
	}

	const athlete = url.searchParams.get('athlete');
	if (!athlete || !['zhenya', 'ellz'].includes(athlete)) {
		return new Response('Invalid athlete parameter. Use ?athlete=zhenya or ?athlete=ellz', {
			status: 400
		});
	}

	// Build callback URL
	const origin = url.origin;
	const redirectUri = `${origin}/api/strava/callback`;

	// State contains the athlete identifier for the callback
	const state = athlete;

	const authUrl = getStravaAuthUrl(platform.env.STRAVA_CLIENT_ID, redirectUri, state);

	redirect(302, authUrl);
};
