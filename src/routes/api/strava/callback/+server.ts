import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { exchangeCodeForTokens, type StoredTokens } from '$lib/services/strava';

export const GET: RequestHandler = async ({ url, platform }) => {
	if (!platform?.env?.RIVALRUN_KV || !platform?.env?.STRAVA_CLIENT_ID || !platform?.env?.STRAVA_CLIENT_SECRET) {
		return new Response('Strava not configured', { status: 500 });
	}

	const code = url.searchParams.get('code');
	const state = url.searchParams.get('athlete') || url.searchParams.get('state');
	const error = url.searchParams.get('error');

	if (error) {
		redirect(302, `/?error=${encodeURIComponent(error)}`);
	}

	if (!code) {
		return new Response('Missing authorization code', { status: 400 });
	}

	if (state !== 'zhenya') {
		return new Response('Invalid state parameter. Only zhenya OAuth is supported.', { status: 400 });
	}

	const { RIVALRUN_KV, STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET } = platform.env;

	try {
		const tokens = await exchangeCodeForTokens(STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, code);

		// Store tokens in KV
		const storedTokens: StoredTokens = {
			refreshToken: tokens.refresh_token,
			accessToken: tokens.access_token,
			expiresAt: tokens.expires_at,
			athleteId: tokens.athlete?.id
		};

		await RIVALRUN_KV.put(`tokens:${state}`, JSON.stringify(storedTokens));

		// Clear any cached athlete data so it refreshes
		await RIVALRUN_KV.delete(`athletes:${state}`);

		redirect(302, `/?connected=${state}`);
	} catch (err) {
		console.error('OAuth callback error:', err);
		const message = err instanceof Error ? err.message : 'Unknown error';
		redirect(302, `/?error=${encodeURIComponent(message)}`);
	}
};
