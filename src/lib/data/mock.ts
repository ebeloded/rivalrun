import type { Athlete } from "../types";

export const MOCK_ZHENYA: Athlete = {
  id: "zhenya",
  name: "Zhenya",
  nickname: "The Red Rocket",
  tagline: "You're going down (in pace)!",
  theme: "red",
  avatar: "/assets/zhenya.png",
  stats: {
    weeklyMileageKm: 55,
    monthlyVolumeKm: 210,
    longestRunKm: 22,
    avgPaceMinPerKm: 4.75, // 4:45
    paceTrend: {
      value: "4:45/km",
      direction: "down",
      label: "SPEEDING UP!",
    },
    elevationGain: 950,
    consistencyStreak: 18,
    consistencyScore: 85,
    totalRuns: 18,
  },
  recentRuns: [
    {
      id: "z1",
      date: "2025-01-27",
      distanceKm: 4,
      durationMin: 18,
      paceMinPerKm: 4.5,
      title: "Interval Blast (4x1km)",
      type: "workout",
    },
    {
      id: "z2",
      date: "2025-01-25",
      distanceKm: 10,
      durationMin: 49,
      paceMinPerKm: 4.9,
      title: "Tempo Tuesday",
      type: "run",
    },
    {
      id: "z3",
      date: "2025-01-22",
      distanceKm: 22,
      durationMin: 115,
      paceMinPerKm: 5.2,
      title: "Long Run",
      type: "long_run",
    },
  ],
};

export const MOCK_ELLZ: Athlete = {
  id: "ellz",
  name: "Ellz",
  nickname: "Green Machine",
  tagline: "See you at the finish!",
  theme: "green",
  avatar: "/assets/ellz.png",
  stats: {
    weeklyMileageKm: 60,
    monthlyVolumeKm: 230,
    longestRunKm: 24,
    avgPaceMinPerKm: 4.67, // 4:40
    paceTrend: {
      value: "4:40/km",
      direction: "steady",
      label: "STEADY AS A ROCK!",
    },
    elevationGain: 1100,
    consistencyStreak: 21,
    consistencyScore: 92,
    totalRuns: 21,
  },
  recentRuns: [
    {
      id: "e1",
      date: "2025-01-27",
      distanceKm: 12,
      durationMin: 62,
      paceMinPerKm: 5.17,
      title: "Hills of Doom",
      type: "run",
    },
    {
      id: "e2",
      date: "2025-01-25",
      distanceKm: 8,
      durationMin: 36,
      paceMinPerKm: 4.5,
      title: "Speed Session (800m reps)",
      type: "workout",
    },
    {
      id: "e3",
      date: "2025-01-22",
      distanceKm: 24,
      durationMin: 118,
      paceMinPerKm: 4.9,
      title: "Long Run",
      type: "long_run",
    },
  ],
};
