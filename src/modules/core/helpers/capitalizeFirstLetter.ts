export const capitalizeFirstLetter = (value?: string | null): string => {
  if (!value) return '';

  const trimmed = value.trim();
  if (trimmed.length === 0) return '';

  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
};
