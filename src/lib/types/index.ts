export interface Athlete {
  id: string;
  name: string;
  nickname: string;
  tagline: string;
  avatar?: string;
  theme: "red" | "green";
  stats: AthleteStats;
  recentRuns: Run[];
}

export interface AthleteStats {
  weeklyMileageKm: number;
  monthlyVolumeKm: number;
  longestRunKm: number;
  avgPaceMinPerKm: number; // e.g., 5.5 (5:30/km)
  paceTrend: {
    value: string; // e.g., "4:45/km"
    direction: "up" | "down" | "steady";
    label: string; // e.g., "SPEEDING UP!", "STEADY AS A ROCK!"
  };
  elevationGain: number; // meters
  consistencyStreak: number; // days
  consistencyScore: number; // 0-100 (kept for backward compatibility)
  totalRuns: number;
}

export interface Run {
  id: string;
  date: string;
  distanceKm: number;
  durationMin: number;
  paceMinPerKm: number;
  title: string;
  type: "run" | "workout" | "long_run";
}
