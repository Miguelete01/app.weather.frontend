export type MetricValueType = 'standard' | 'metric' | 'imperial';
export type MetricLabelType = 'Estandard' | 'Imperial' | 'Metrico';

export type MetricInfoType = {
  label: MetricLabelType;
  value: MetricValueType;
};
