const mondayRainChance = [
  24, 22, 20, 18, 15, 12, 9, 6, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 5,
];
const tuesdayRainChance = [
  7, 10, 13, 17, 21, 25, 29, 34, 40, 49, 54, 60, 66, 71, 76, 81, 85, 88, 91, 92,
  92, 91, 90, 89,
];

export const atlantaWeather = {
  location: "Atlanta, Georgia",
  observedPrecipitation: 0.32,
  observationWindow: "Past 48 hours",
  forecast: [
    {
      day: "Mon",
      conditions: "Partly cloudy",
      high: 61,
      low: 42,
      chance: Math.max(...mondayRainChance),
      humidity: 86,
      wind: 11,
    },
    {
      day: "Tue",
      conditions: "Rain",
      high: 57,
      low: 40,
      chance: Math.max(...tuesdayRainChance),
      humidity: 79,
      wind: 15,
    },
    {
      day: "Wed",
      conditions: "Cloudy",
      high: 55,
      low: 38,
      chance: 20,
      humidity: 68,
      wind: 12,
    },
    {
      day: "Thu",
      conditions: "Partly cloudy",
      high: 60,
      low: 42,
      chance: 10,
      humidity: 63,
      wind: 8,
    },
    {
      day: "Fri",
      conditions: "Rain",
      high: 64,
      low: 46,
      chance: 75,
      humidity: 84,
      wind: 16,
    },
  ],
} as const;

function dailyCycle(hour: number, peakHour: number) {
  return (1 + Math.cos(((hour - peakHour) * Math.PI) / 12)) / 2;
}

export const hourlyForecast = [mondayRainChance, tuesdayRainChance].flatMap(
  (rainChance, dayIndex) => {
    const day = atlantaWeather.forecast[dayIndex];
    return rainChance.map((chance, hour) => {
      const temperatureAt = (time: number) =>
        day.low + (day.high - day.low) * dailyCycle(time, 15);
      // The temperature profile only turns at 03:00 and 15:00, so the
      // endpoints bound each hour and recover the five-day table's daily extrema.
      const startTemperature = temperatureAt(hour);
      const endTemperature = temperatureAt(hour + 1);
      return {
        hour: dayIndex * 24 + hour,
        label: `${day.day} ${String(hour).padStart(2, "0")}:00`,
        high: Math.round(Math.max(startTemperature, endTemperature)),
        low: Math.round(Math.min(startTemperature, endTemperature)),
        humidity: day.humidity - Math.round(22 * (1 - dailyCycle(hour, 6))),
        wind: day.wind - Math.round(6 * (1 - dailyCycle(hour, 14))),
        chance,
      };
    });
  },
);
