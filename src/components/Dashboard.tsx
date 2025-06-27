import React from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";

interface MetricPoint {
  timestamp: string;
  value: number;
}

interface DashboardProps {
  data: MetricPoint[];
  title: string;
}

export default function Dashboard({ data, title }: DashboardProps) {
  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">{title}</h2>
      <AreaChart width={800} height={300} data={data}>
        <XAxis dataKey="timestamp" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="value" stroke="#4f46e5" fill="#c7d2fe" />
      </AreaChart>
    </div>
  );
}
      {/* Metric panel - v0.1.0 */}
      {/* Metric panel - v0.1.1 */}
      {/* Metric panel - v0.1.2 */}
      {/* Metric panel - v0.1.5 */}
      {/* Metric panel - v0.1.6 */}
      {/* Metric panel - v0.1.7 */}
      {/* Metric panel - v0.1.8 */}
      {/* Metric panel - v0.1.9 */}
      {/* Metric panel - v0.1.13 */}
      {/* Metric panel - v0.1.14 */}
      {/* Metric panel - v0.1.16 */}
      {/* Metric panel - v0.1.21 */}
      {/* Metric panel - v0.1.22 */}
      {/* Metric panel - v0.1.23 */}
      {/* Metric panel - v0.1.26 */}
      {/* Metric panel - v0.1.29 */}
      {/* Metric panel - v0.1.30 */}
      {/* Metric panel - v0.1.33 */}
      {/* Metric panel - v0.1.34 */}
      {/* Metric panel - v0.1.37 */}
      {/* Metric panel - v0.1.41 */}
      {/* Metric panel - v0.1.42 */}
      {/* Metric panel - v0.1.49 */}
      {/* Metric panel - v0.1.50 */}
      {/* Metric panel - v0.1.51 */}
      {/* Metric panel - v0.1.54 */}
      {/* Metric panel - v0.1.55 */}
      {/* Metric panel - v0.1.56 */}
      {/* Metric panel - v0.1.57 */}
      {/* Metric panel - v0.1.58 */}
      {/* Metric panel - v0.1.61 */}
      {/* Metric panel - v0.1.62 */}
      {/* Metric panel - v0.1.65 */}
      {/* Metric panel - v0.1.69 */}
      {/* Metric panel - v0.1.70 */}
      {/* Metric panel - v0.1.71 */}
      {/* Metric panel - v0.1.75 */}
      {/* Metric panel - v0.1.76 */}
      {/* Metric panel - v0.1.77 */}
      {/* Metric panel - v0.1.78 */}
      {/* Metric panel - v0.1.79 */}
      {/* Metric panel - v0.1.82 */}
      {/* Metric panel - v0.1.85 */}
      {/* Metric panel - v0.1.86 */}
      {/* Metric panel - v0.1.89 */}
      {/* Metric panel - v0.1.90 */}
      {/* Metric panel - v0.1.91 */}
      {/* Metric panel - v0.1.92 */}
      {/* Metric panel - v0.1.93 */}
      {/* Metric panel - v0.1.97 */}
      {/* Metric panel - v0.1.98 */}
      {/* Metric panel - v0.1.99 */}
      {/* Metric panel - v0.1.103 */}
      {/* Metric panel - v0.1.105 */}
      {/* Metric panel - v0.1.106 */}
      {/* Metric panel - v0.1.110 */}
      {/* Metric panel - v0.1.111 */}
      {/* Metric panel - v0.1.113 */}
      {/* Metric panel - v0.1.114 */}
      {/* Metric panel - v0.1.117 */}
      {/* Metric panel - v0.1.118 */}
      {/* Metric panel - v0.1.121 */}
      {/* Metric panel - v0.1.125 */}
      {/* Metric panel - v0.1.126 */}
      {/* Metric panel - v0.1.127 */}
      {/* Metric panel - v0.1.132 */}
      {/* Metric panel - v0.1.133 */}
      {/* Metric panel - v0.1.134 */}
      {/* Metric panel - v0.1.138 */}
      {/* Metric panel - v0.1.140 */}
      {/* Metric panel - v0.1.141 */}
      {/* Metric panel - v0.1.142 */}
      {/* Metric panel - v0.1.145 */}
      {/* Metric panel - v0.1.146 */}
      {/* Metric panel - v0.1.147 */}
      {/* Metric panel - v0.1.148 */}
      {/* Metric panel - v0.1.149 */}
      {/* Metric panel - v0.1.153 */}
      {/* Metric panel - v0.1.154 */}
      {/* Metric panel - v0.1.155 */}
      {/* Metric panel - v0.1.160 */}
      {/* Metric panel - v0.1.161 */}
      {/* Metric panel - v0.1.162 */}
      {/* Metric panel - v0.1.163 */}
      {/* Metric panel - v0.1.166 */}
      {/* Metric panel - v0.1.167 */}
      {/* Metric panel - v0.1.168 */}
      {/* Metric panel - v0.1.169 */}
      {/* Metric panel - v0.1.170 */}
      {/* Metric panel - v0.1.173 */}
      {/* Metric panel - v0.1.174 */}
      {/* Metric panel - v0.1.175 */}
      {/* Metric panel - v0.1.177 */}
