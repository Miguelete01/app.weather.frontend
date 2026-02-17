export const formatWeatherTime = (timestamp: number = 1, timezone: number = 1): string => {
  const utcDate = new Date(timestamp * 1000);

  const localTime = new Date(
    utcDate.getTime() + timezone * 1000
  );

  return localTime.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
    hour12: true
  });
}