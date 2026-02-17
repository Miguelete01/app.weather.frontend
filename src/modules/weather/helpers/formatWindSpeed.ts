import { MetricValueType } from "../types/MetricType";

export const formatWindSpeed = (
  windSpeed: number | null | undefined,
  units: MetricValueType
): string => {
  if (windSpeed == null || isNaN(windSpeed)) return '';

  if (units === 'imperial') {
    return `${Math.round(windSpeed)} mph`;
  }

  const kmh = windSpeed * 3.6;
  return `${Math.round(kmh)} km/h`;
};