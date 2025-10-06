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
  { hour: "0H", GET: 100, POST: 100, PUT: 50, DELETE: 100 },
  { hour: "4H", GET: 80, POST: 120, PUT: 60, DELETE: 40 },
  { hour: "8H", GET: 70, POST: 150, PUT: 30, DELETE: 50 },
  { hour: "12H", GET: 60, POST: 100, PUT: 80, DELETE: 40 },
  { hour: "16H", GET: 90, POST: 110, PUT: 70, DELETE: 30 },
  { hour: "20H", GET: 110, POST: 90, PUT: 50, DELETE: 40 },
  { hour: "24H", GET: 120, POST: 130, PUT: 60, DELETE: 100 },
];

export const labelItems = [
  { color: "green", label: "GET" },
  { color: "blue", label: "POST" },
  { color: "purple", label: "PUT" },
  { color: "red", label: "DELETE" },
];

const RequestPerEndpointChart = () => {
  return (
    <>
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          {/* XAxis uses 'hour' */}
          <XAxis dataKey="hour" />

          {/* YAxis uses numerical request counts */}
          <YAxis />

          <Tooltip
            formatter={(value, name) => [value, name]}
            labelFormatter={(label) => `Hour: ${label}`}
            contentStyle={{
              backgroundColor: "black",
              border: "none",
              color: "white",
            }}
            itemStyle={{ color: "white" }}
            labelStyle={{ color: "white" }}
          />

          {/* Line for GET requests */}
          <Line
            type="monotone"
            dataKey="GET"
            stroke="green"
            strokeWidth={2}
            dot={false}
          />

          {/* Line for POST requests */}
          <Line
            type="monotone"
            dataKey="POST"
            stroke="blue"
            strokeWidth={2}
            dot={false}
          />

          {/* Line for PUT requests */}
          <Line
            type="monotone"
            dataKey="PUT"
            stroke="purple"
            strokeWidth={2}
            dot={false}
          />

          {/* Line for DELETE requests */}
          <Line
            type="monotone"
            dataKey="DELETE"
            stroke="red"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </>
  );
};

export default RequestPerEndpointChart;
