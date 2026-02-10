import type { Athlete, AthleteStats, Run } from '$lib/types';

// Strava API types
interface StravaTokenResponse {
	access_token: string;
	refresh_token: string;
	expires_at: number;
	athlete?: {
		id: number;
		firstname: string;
		lastname: string;
	};
}

interface StravaActivity {
	id: number;
	name: string;
	type: string;
	sport_type: string;
	start_date: string;
	distance: number; // meters
	moving_time: number; // seconds
	elapsed_time: number;
	total_elevation_gain: number;
	workout_type: number | null;
}

interface StravaAthleteStats {
	recent_run_totals: {
		count: number;
		distance: number;
		moving_time: number;
		elapsed_time: number;
		elevation_gain: number;
	};
	ytd_run_totals: {
		count: number;
		distance: number;
		moving_time: number;
		elapsed_time: number;
	};
	all_run_totals: {
		count: number;
		distance: number;
		moving_time: number;
		elapsed_time: number;
	};
}

// Stored token structure in KV
export interface StoredTokens {
	refreshToken: string;
	accessToken: string;
	expiresAt: number; // Unix timestamp
	athleteId?: number;
}

// Athlete config for transforming data
export interface AthleteConfig {
	id: string;
	name: string;
	nickname: string;
	tagline: string;
	theme: 'red' | 'green';
	avatar?: string;
}

const STRAVA_API_BASE = 'https://www.strava.com/api/v3';
const STRAVA_OAUTH_URL = 'https://www.strava.com/oauth/token';

export async function refreshAccessToken(
	clientId: string,
	clientSecret: string,
	refreshToken: string
): Promise<StravaTokenResponse> {
	const response = await fetch(STRAVA_OAUTH_URL, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			client_id: clientId,
			client_secret: clientSecret,
			refresh_token: refreshToken,
			grant_type: 'refresh_token'
		})
	});

	if (!response.ok) {
		const error = await response.text();
		throw new Error(`Failed to refresh token: ${response.status} ${error}`);
	}

	return response.json();
}

export async function exchangeCodeForTokens(
	clientId: string,
	clientSecret: string,
	code: string
): Promise<StravaTokenResponse> {
	const response = await fetch(STRAVA_OAUTH_URL, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			client_id: clientId,
			client_secret: clientSecret,
			code,
			grant_type: 'authorization_code'
		})
	});

	if (!response.ok) {
		const error = await response.text();
		throw new Error(`Failed to exchange code: ${response.status} ${error}`);
	}

	return response.json();
}

export async function getAthleteActivities(
	accessToken: string,
	perPage = 10,
	after?: number
): Promise<StravaActivity[]> {
	const params = new URLSearchParams({
		per_page: perPage.toString()
	});
	if (after) {
		params.set('after', after.toString());
	}

	const response = await fetch(`${STRAVA_API_BASE}/athlete/activities?${params}`, {
		headers: { Authorization: `Bearer ${accessToken}` }
	});

	if (!response.ok) {
		throw new Error(`Failed to fetch activities: ${response.status}`);
	}

	const activities: StravaActivity[] = await response.json();
	// Filter to only runs
	return activities.filter((a) => a.type === 'Run' || a.sport_type === 'Run');
}

export async function getAthleteStats(
	accessToken: string,
	athleteId: number
): Promise<StravaAthleteStats> {
	const response = await fetch(`${STRAVA_API_BASE}/athletes/${athleteId}/stats`, {
		headers: { Authorization: `Bearer ${accessToken}` }
	});

	if (!response.ok) {
		throw new Error(`Failed to fetch stats: ${response.status}`);
	}

	return response.json();
}

export async function getAthlete(accessToken: string): Promise<{ id: number }> {
	const response = await fetch(`${STRAVA_API_BASE}/athlete`, {
		headers: { Authorization: `Bearer ${accessToken}` }
	});

	if (!response.ok) {
		throw new Error(`Failed to fetch athlete: ${response.status}`);
	}

	return response.json();
}

function metersToKm(meters: number): number {
	return Math.round((meters / 1000) * 100) / 100;
}

function secondsToMinutes(seconds: number): number {
	return Math.round((seconds / 60) * 10) / 10;
}

function calculatePace(distanceMeters: number, timeSeconds: number): number {
	if (distanceMeters === 0) return 0;
	const km = distanceMeters / 1000;
	const minutes = timeSeconds / 60;
	return Math.round((minutes / km) * 100) / 100;
}

function formatPace(paceMinPerKm: number): string {
	const mins = Math.floor(paceMinPerKm);
	const secs = Math.round((paceMinPerKm - mins) * 60);
	return `${mins}:${secs.toString().padStart(2, '0')}/km`;
}

function determineRunType(activity: StravaActivity): 'run' | 'workout' | 'long_run' {
	const distanceKm = activity.distance / 1000;

	// Strava workout_type: 0 = default, 1 = race, 2 = long run, 3 = workout
	if (activity.workout_type === 2 || distanceKm >= 18) {
		return 'long_run';
	}
	if (activity.workout_type === 3 || activity.name.toLowerCase().includes('interval')) {
		return 'workout';
	}
	return 'run';
}

export function transformActivitiesToRuns(activities: StravaActivity[]): Run[] {
	return activities.map((activity) => ({
		id: activity.id.toString(),
		date: activity.start_date.split('T')[0],
		distanceKm: metersToKm(activity.distance),
		durationMin: secondsToMinutes(activity.moving_time),
		paceMinPerKm: calculatePace(activity.distance, activity.moving_time),
		title: activity.name,
		type: determineRunType(activity)
	}));
}

export function calculateAthleteStats(
	activities: StravaActivity[],
	stravaStats: StravaAthleteStats
): AthleteStats {
	// Get activities from last 7 days
	const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
	const weeklyActivities = activities.filter(
		(a) => new Date(a.start_date).getTime() > oneWeekAgo
	);

	// Get activities from last 30 days
	const oneMonthAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
	const monthlyActivities = activities.filter(
		(a) => new Date(a.start_date).getTime() > oneMonthAgo
	);

	const weeklyMileageKm = metersToKm(
		weeklyActivities.reduce((sum, a) => sum + a.distance, 0)
	);

	const monthlyVolumeKm = metersToKm(
		monthlyActivities.reduce((sum, a) => sum + a.distance, 0)
	);

	const longestRunKm = metersToKm(
		Math.max(...activities.map((a) => a.distance), 0)
	);

	// Calculate average pace from recent activities
	const totalDistance = activities.reduce((sum, a) => sum + a.distance, 0);
	const totalTime = activities.reduce((sum, a) => sum + a.moving_time, 0);
	const avgPaceMinPerKm = calculatePace(totalDistance, totalTime);

	// Calculate elevation gain from monthly activities
	const elevationGain = Math.round(
		monthlyActivities.reduce((sum, a) => sum + a.total_elevation_gain, 0)
	);

	// Calculate consistency (runs in the last 4 weeks)
	const consistencyScore = Math.min(100, Math.round((monthlyActivities.length / 20) * 100));

	// Streak: count consecutive days with runs (simplified)
	const consistencyStreak = calculateStreak(activities);

	// Pace trend (compare last 5 runs vs previous 5)
	const paceTrend = calculatePaceTrend(activities);

	return {
		weeklyMileageKm,
		monthlyVolumeKm,
		longestRunKm,
		avgPaceMinPerKm,
		paceTrend: {
			value: formatPace(avgPaceMinPerKm),
			direction: paceTrend.direction,
			label: paceTrend.label
		},
		elevationGain,
		consistencyStreak,
		consistencyScore,
		totalRuns: stravaStats.recent_run_totals.count
	};
}

function calculateStreak(activities: StravaActivity[]): number {
	if (activities.length === 0) return 0;

	const sortedDates = activities
		.map((a) => new Date(a.start_date).toISOString().split('T')[0])
		.sort()
		.reverse();

	const uniqueDates = [...new Set(sortedDates)];
	let streak = 1;
	const today = new Date().toISOString().split('T')[0];

	// If no run today or yesterday, streak is broken
	const daysDiff = Math.floor(
		(new Date(today).getTime() - new Date(uniqueDates[0]).getTime()) / (24 * 60 * 60 * 1000)
	);
	if (daysDiff > 1) return 0;

	for (let i = 0; i < uniqueDates.length - 1; i++) {
		const current = new Date(uniqueDates[i]);
		const next = new Date(uniqueDates[i + 1]);
		const diff = (current.getTime() - next.getTime()) / (24 * 60 * 60 * 1000);

		if (diff <= 1) {
			streak++;
		} else {
			break;
		}
	}

	return streak;
}

function calculatePaceTrend(activities: StravaActivity[]): {
	direction: 'up' | 'down' | 'steady';
	label: string;
} {
	if (activities.length < 6) {
		return { direction: 'steady', label: 'BUILDING BASE' };
	}

	const recent5 = activities.slice(0, 5);
	const previous5 = activities.slice(5, 10);

	if (previous5.length < 3) {
		return { direction: 'steady', label: 'STEADY AS A ROCK!' };
	}

	const recentPace = calculatePace(
		recent5.reduce((s, a) => s + a.distance, 0),
		recent5.reduce((s, a) => s + a.moving_time, 0)
	);

	const previousPace = calculatePace(
		previous5.reduce((s, a) => s + a.distance, 0),
		previous5.reduce((s, a) => s + a.moving_time, 0)
	);

	const diff = previousPace - recentPace; // Positive = getting faster

	if (diff > 0.1) {
		return { direction: 'down', label: 'SPEEDING UP!' };
	} else if (diff < -0.1) {
		return { direction: 'up', label: 'TAKING IT EASY' };
	}
	return { direction: 'steady', label: 'STEADY AS A ROCK!' };
}

export async function fetchAthleteData(
	kv: KVNamespace,
	athleteKey: string,
	config: AthleteConfig,
	clientId: string,
	clientSecret: string
): Promise<Athlete> {
	// Check cache first
	const cachedData = await kv.get(`athletes:${athleteKey}`, 'json');
	if (cachedData) {
		return cachedData as Athlete;
	}

	// Get stored tokens
	const storedTokens = await kv.get<StoredTokens>(`tokens:${athleteKey}`, 'json');
	if (!storedTokens) {
		throw new Error(`No tokens found for ${athleteKey}`);
	}

	// Check if access token is expired
	let accessToken = storedTokens.accessToken;
	let athleteId = storedTokens.athleteId;

	if (!accessToken || Date.now() / 1000 > storedTokens.expiresAt - 300) {
		// Refresh token (with 5 min buffer)
		const newTokens = await refreshAccessToken(
			clientId,
			clientSecret,
			storedTokens.refreshToken
		);

		accessToken = newTokens.access_token;
		athleteId = athleteId || newTokens.athlete?.id;

		// Store new tokens
		await kv.put(
			`tokens:${athleteKey}`,
			JSON.stringify({
				refreshToken: newTokens.refresh_token,
				accessToken: newTokens.access_token,
				expiresAt: newTokens.expires_at,
				athleteId
			} satisfies StoredTokens)
		);
	}

	// Get athlete ID if we don't have it
	if (!athleteId) {
		const athlete = await getAthlete(accessToken);
		athleteId = athlete.id;
	}

	const athlete = await buildAthleteFromAccessToken(accessToken, config, athleteId);

	// Cache for 1 hour
	await kv.put(`athletes:${athleteKey}`, JSON.stringify(athlete), {
		expirationTtl: 3600
	});

	return athlete;
}

async function buildAthleteFromAccessToken(
	accessToken: string,
	config: AthleteConfig,
	athleteId?: number
): Promise<Athlete> {
	let resolvedAthleteId = athleteId;
	if (!resolvedAthleteId) {
		const athlete = await getAthlete(accessToken);
		resolvedAthleteId = athlete.id;
	}

	const [activities, stats] = await Promise.all([
		getAthleteActivities(accessToken, 20),
		getAthleteStats(accessToken, resolvedAthleteId)
	]);

	return {
		...config,
		stats: calculateAthleteStats(activities, stats),
		recentRuns: transformActivitiesToRuns(activities.slice(0, 5))
	};
}

export async function fetchAthleteDataFromAccessToken(
	accessToken: string,
	config: AthleteConfig,
	athleteId?: number
): Promise<Athlete> {
	return buildAthleteFromAccessToken(accessToken, config, athleteId);
}

export async function fetchAthleteDataWithRefreshToken(
	config: AthleteConfig,
	clientId: string,
	clientSecret: string,
	refreshToken: string,
	athleteId?: number
): Promise<Athlete> {
	const tokenResponse = await refreshAccessToken(clientId, clientSecret, refreshToken);
	return buildAthleteFromAccessToken(
		tokenResponse.access_token,
		config,
		athleteId || tokenResponse.athlete?.id
	);
}

export function getStravaAuthUrl(clientId: string, redirectUri: string, state: string): string {
	const params = new URLSearchParams({
		client_id: clientId,
		redirect_uri: redirectUri,
		response_type: 'code',
		scope: 'read,activity:read',
		state
	});
	return `https://www.strava.com/oauth/authorize?${params}`;
}
