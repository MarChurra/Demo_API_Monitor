import React from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { hour: "0H", responseTime: 400 },
  { hour: "4H", responseTime: 100 },
  { hour: "8H", responseTime: 200 },
  { hour: "12H", responseTime: 100 },
  { hour: "16H", responseTime: 1000 },
  { hour: "20H", responseTime: 2000 },
  { hour: "24H", responseTime: 100 },
];

const LatencyChart = () => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="hour" />
        <YAxis />
        <Tooltip
          formatter={(value) => [`${value} ms`, "Tempo de Resposta"]}
          labelFormatter={(label) => `Hora: ${label}`}
          contentStyle={{
            backgroundColor: "black",
            border: "none",
            color: "white",
          }}
          itemStyle={{ color: "white" }}
          labelStyle={{ color: "white" }}
        />

        <Line
          type="monotone"
          dataKey="responseTime"
          stroke="hsl(var(--primary))"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LatencyChart;
