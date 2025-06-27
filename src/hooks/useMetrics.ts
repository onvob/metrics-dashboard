import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useMetrics(endpoint: string) {
  const { data, error, isLoading } = useSWR(endpoint, fetcher, {
    refreshInterval: 5000,
  });

  return {
    metrics: data,
    isLoading,
    isError: error,
  };
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}

export interface MetricPanelProps {
  title: string;
  data: number[];
}
