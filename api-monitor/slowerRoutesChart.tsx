import React from "react";

import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { method: "GET", time: 400 },
  { method: "POST", time: 200 },
  { method: "PUT", time: 300 },
  { method: "DELETE", time: 500 },
];

export const labelItems = [
  { color: "green", label: "GET" },
  { color: "blue", label: "POST" },
  { color: "purple", label: "PUT" },
  { color: "red", label: "DELETE" },
];

const SlowerRoutesChart = () => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <ComposedChart
        layout="vertical"
        data={data}
      >
        <XAxis type="number" />
        <YAxis type="category" dataKey="method" />
        <Tooltip
          formatter={(value, name) => [`${value} ms`, "Response Time"]}
          contentStyle={{
            backgroundColor: "black",
            border: "none",
            color: "white",
          }}
          itemStyle={{ color: "white" }}
          labelStyle={{ color: "white" }}
        />
        <Bar dataKey="time" barSize={30}>
          {data.map((entry, index) => {
            const colorObj = labelItems.find(
              (label) => label.label === entry.method
            );
            return (
              <Cell
                key={`cell-${index}`}
                fill={colorObj ? colorObj.color : "gray"}
              />
            );
          })}
        </Bar>
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default SlowerRoutesChart;
