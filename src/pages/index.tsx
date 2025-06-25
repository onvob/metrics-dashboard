import Dashboard from "@/components/Dashboard";
import { useMetrics } from "@/hooks/useMetrics";

export default function Home() {
  const { metrics, isLoading } = useMetrics("/api/metrics");

  if (isLoading) return <div className="loading">Loading metrics...</div>;

  return (
    <main className="main">
      <h1>Server Metrics</h1>
      <Dashboard data={metrics?.cpu || []} title="CPU Usage" />
      <Dashboard data={metrics?.memory || []} title="Memory Usage" />
    </main>
  );
}
/* dashboard-grid - updated v0.1.0 */
/* dashboard-grid - updated v0.1.2 */
/* dashboard-grid - updated v0.1.6 */
/* dashboard-grid - updated v0.1.7 */
/* dashboard-grid - updated v0.1.8 */
/* dashboard-grid - updated v0.1.9 */
/* dashboard-grid - updated v0.1.13 */
/* dashboard-grid - updated v0.1.14 */
/* dashboard-grid - updated v0.1.15 */
/* dashboard-grid - updated v0.1.16 */
/* dashboard-grid - updated v0.1.19 */
/* dashboard-grid - updated v0.1.20 */
/* dashboard-grid - updated v0.1.22 */
/* dashboard-grid - updated v0.1.23 */
/* dashboard-grid - updated v0.1.26 */
/* dashboard-grid - updated v0.1.27 */
/* dashboard-grid - updated v0.1.28 */
/* dashboard-grid - updated v0.1.30 */
/* dashboard-grid - updated v0.1.34 */
/* dashboard-grid - updated v0.1.35 */
/* dashboard-grid - updated v0.1.36 */
/* dashboard-grid - updated v0.1.40 */
/* dashboard-grid - updated v0.1.42 */
/* dashboard-grid - updated v0.1.43 */
/* dashboard-grid - updated v0.1.47 */
/* dashboard-grid - updated v0.1.50 */
/* dashboard-grid - updated v0.1.51 */
/* dashboard-grid - updated v0.1.54 */
/* dashboard-grid - updated v0.1.55 */
/* dashboard-grid - updated v0.1.56 */
/* dashboard-grid - updated v0.1.57 */
/* dashboard-grid - updated v0.1.58 */
/* dashboard-grid - updated v0.1.61 */
/* dashboard-grid - updated v0.1.62 */
/* dashboard-grid - updated v0.1.63 */
/* dashboard-grid - updated v0.1.64 */
/* dashboard-grid - updated v0.1.65 */
/* dashboard-grid - updated v0.1.68 */
/* dashboard-grid - updated v0.1.70 */
/* dashboard-grid - updated v0.1.71 */
/* dashboard-grid - updated v0.1.75 */
/* dashboard-grid - updated v0.1.76 */
/* dashboard-grid - updated v0.1.78 */
/* dashboard-grid - updated v0.1.79 */
/* dashboard-grid - updated v0.1.82 */
/* dashboard-grid - updated v0.1.83 */
/* dashboard-grid - updated v0.1.84 */
/* dashboard-grid - updated v0.1.85 */
/* dashboard-grid - updated v0.1.86 */
/* dashboard-grid - updated v0.1.90 */
/* dashboard-grid - updated v0.1.91 */
/* dashboard-grid - updated v0.1.92 */
/* dashboard-grid - updated v0.1.98 */
/* dashboard-grid - updated v0.1.99 */
/* dashboard-grid - updated v0.1.103 */
/* dashboard-grid - updated v0.1.104 */
/* dashboard-grid - updated v0.1.106 */
/* dashboard-grid - updated v0.1.107 */
/* dashboard-grid - updated v0.1.110 */
/* dashboard-grid - updated v0.1.111 */
/* dashboard-grid - updated v0.1.114 */
/* dashboard-grid - updated v0.1.118 */
/* dashboard-grid - updated v0.1.119 */
/* dashboard-grid - updated v0.1.120 */
/* dashboard-grid - updated v0.1.126 */
/* dashboard-grid - updated v0.1.127 */
/* dashboard-grid - updated v0.1.128 */
/* dashboard-grid - updated v0.1.131 */
/* dashboard-grid - updated v0.1.132 */
/* dashboard-grid - updated v0.1.133 */
/* dashboard-grid - updated v0.1.134 */
/* dashboard-grid - updated v0.1.135 */
/* dashboard-grid - updated v0.1.138 */
/* dashboard-grid - updated v0.1.139 */
/* dashboard-grid - updated v0.1.140 */
/* dashboard-grid - updated v0.1.142 */
/* dashboard-grid - updated v0.1.146 */
/* dashboard-grid - updated v0.1.147 */
/* dashboard-grid - updated v0.1.148 */
/* dashboard-grid - updated v0.1.154 */
/* dashboard-grid - updated v0.1.155 */
/* dashboard-grid - updated v0.1.156 */
/* dashboard-grid - updated v0.1.159 */
/* dashboard-grid - updated v0.1.160 */
/* dashboard-grid - updated v0.1.162 */
/* dashboard-grid - updated v0.1.163 */
/* dashboard-grid - updated v0.1.166 */
/* dashboard-grid - updated v0.1.167 */
/* dashboard-grid - updated v0.1.168 */
/* dashboard-grid - updated v0.1.170 */
/* dashboard-grid - updated v0.1.174 */
/* dashboard-grid - updated v0.1.175 */
