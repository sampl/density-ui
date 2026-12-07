import {
  Accordion,
  BarChart,
  Heading,
  LineChart,
  Table,
  Text,
  View,
  type TableColumn,
} from "density-ui/react";
import { useState, type Ref } from "react";
import { atlantaWeather, hourlyForecast } from "./weather";

const forecast = atlantaWeather.forecast;
function forecastColumn(
  key: string,
  label: string,
  rowHeader?: boolean,
): TableColumn {
  return {
    key,
    header: (
      <Text emphasis="tertiary" size="xs">
        {label}
      </Text>
    ),
    rowHeader,
  };
}

const dayColumn = forecastColumn("day", "Day", true);
const temperatureRange = `${Math.min(...forecast.map(({ low }) => low))}–${Math.max(...forecast.map(({ high }) => high))}`;
const precipitationChance = hourlyForecast.map(({ label, chance }) => ({
  label,
  value: chance,
}));

const trendCharts = {
  high: {
    label: "Hourly high temperature",
    title: "Hourly high temperature (°F)",
    color: "red",
  },
  low: {
    label: "Hourly low temperature",
    title: "Hourly low temperature (°F)",
    color: "blue",
  },
  humidity: { label: "Hourly humidity", title: "Humidity (%)", color: "green" },
  wind: {
    label: "Hourly wind speed",
    title: "Wind speed (mph)",
    color: "purple",
  },
} as const;

function ForecastTrend({
  measurement,
}: {
  measurement: keyof typeof trendCharts;
}) {
  const { label, title, color } = trendCharts[measurement];

  return (
    <LineChart
      aria-label={label}
      title={title}
      color={color}
      subtitle="Next 48 hours"
      data={hourlyForecast.map(({ hour, label, ...weather }) => ({
        x: hour,
        label,
        y: weather[measurement],
      }))}
      yDomain="data"
      height={108}
      padding="none"
      size="sm"
    />
  );
}

const peakHumidity = Math.max(...forecast.map(({ humidity }) => humidity));
const peakWind = Math.max(...forecast.map(({ wind }) => wind));
const peakRainChance = Math.max(...forecast.map(({ chance }) => chance));

function forecastTitle(title: string, summary: string) {
  return (
    <>
      {title}{" "}
      <Text emphasis="tertiary" size="xs">
        {summary}
      </Text>
    </>
  );
}

const forecastSections = [
  {
    id: "temperature",
    label: forecastTitle("Temperature", `${temperatureRange} °F`),
    content: (
      <View gap="md" emphasis="tertiary">
        <ForecastTrend measurement="high" />
        <ForecastTrend measurement="low" />
        <Table
          aria-label="Daily temperature forecast"
          emphasis="tertiary"
          columns={[
            dayColumn,
            forecastColumn("high", "High (°F)"),
            forecastColumn("low", "Low (°F)"),
          ]}
          rows={forecast.map(({ day, high, low }) => ({ day, high, low }))}
          dividers
          size="sm"
          padding="sm"
        />
      </View>
    ),
  },
  {
    id: "precipitation",
    label: forecastTitle("Precipitation", `${peakRainChance}%`),
    content: (
      <View gap="md" emphasis="tertiary">
        <Text emphasis="secondary" size="sm">
          {atlantaWeather.observationWindow} ·{" "}
          {atlantaWeather.observedPrecipitation.toFixed(2)} in observed
        </Text>
        <BarChart
          aria-label="Hourly precipitation chance"
          title="Precipitation chance (%)"
          subtitle="Next 48 hours"
          color="blue"
          data={precipitationChance}
          height={108}
          padding="none"
          size="sm"
        />
        <Table
          aria-label="Daily precipitation forecast"
          emphasis="tertiary"
          columns={[
            dayColumn,
            forecastColumn("conditions", "Conditions"),
            forecastColumn("chance", "Peak rain chance"),
          ]}
          rows={forecast.map(({ day, conditions, chance }) => ({
            day,
            conditions,
            chance: `${chance}%`,
          }))}
          dividers
          size="sm"
          padding="sm"
        />
      </View>
    ),
  },
  {
    id: "humidity",
    label: forecastTitle("Humidity", `${peakHumidity}%`),
    content: (
      <View gap="md" emphasis="tertiary">
        <ForecastTrend measurement="humidity" />
        <Table
          aria-label="Daily humidity forecast"
          emphasis="tertiary"
          columns={[dayColumn, forecastColumn("humidity", "Peak humidity (%)")]}
          rows={forecast.map(({ day, humidity }) => ({ day, humidity }))}
          dividers
          size="sm"
          padding="sm"
        />
      </View>
    ),
  },
  {
    id: "wind-speed",
    label: forecastTitle("Wind speed", `${peakWind} mph`),
    content: (
      <View gap="md" emphasis="tertiary">
        <ForecastTrend measurement="wind" />
        <Table
          aria-label="Daily wind speed forecast"
          emphasis="tertiary"
          columns={[dayColumn, forecastColumn("wind", "Peak wind speed (mph)")]}
          rows={forecast.map(({ day, wind }) => ({ day, wind }))}
          dividers
          size="sm"
          padding="sm"
        />
      </View>
    ),
  },
].map((section) => ({
  ...section,
  chevronPosition: "end" as const,
  padding: "sm" as const,
}));
const scrollableForecastSections = forecastSections.map((section) => ({
  ...section,
  scroll: true,
}));

export function LocationWeather({
  id,
  compact,
  forecastRef,
}: {
  id: string;
  compact: boolean;
  forecastRef: Ref<HTMLDivElement>;
}) {
  const [openSections, setOpenSections] = useState<string[]>([
    "temperature",
    "precipitation",
  ]);

  return (
    <View
      id={id}
      role="complementary"
      aria-label="Atlanta weather"
      border={compact ? "block-start" : "none"}
      depth={1}
      gap="none"
      layout="grid"
      rows={compact ? ["auto", "auto"] : ["auto", "fill"]}
      overflow={compact ? undefined : "hidden"}
    >
      <View padding="md">
        <Heading
          title={<Text as="h2">{atlantaWeather.location}</Text>}
          padding="none"
          size="lg"
        />
      </View>
      <View
        ref={forecastRef}
        role="region"
        aria-label="Five-day forecast"
        tabIndex={-1}
        layout="grid"
        rows={compact ? ["auto"] : ["fill"]}
        gap="none"
      >
        <Accordion
          multiple
          value={openSections}
          onValueChange={setOpenSections}
          items={compact ? forecastSections : scrollableForecastSections}
          fill={!compact}
          padding="none"
          size="sm"
        />
      </View>
    </View>
  );
}
