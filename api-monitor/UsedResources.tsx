import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import ChartLabel from "./ChartLabel";

const data = {
  CPU: [
    { name: "Consumido", value: 80, color: "#FF928A" },
    { name: "Livre", value: 20, color: "#8979FF" },
  ],
  Disco: [
    { name: "Consumido", value: 85, color: "#FF928A" },
    { name: "Livre", value: 15, color: "#8979FF" },
  ],
  Memoria: [
    { name: "Consumido", value: 75, color: "#FF928A" },
    { name: "Livre", value: 25, color: "#8979FF" },
  ],
  Rede: [
    { name: "Consumido", value: 60, color: "#FF928A" },
    { name: "Livre", value: 40, color: "#8979FF" },
  ],
};

export const labelItems = [
  { color: "#8979FF", label: "Livre" },
  { color: "#FF928A", label: "Consumido" },
];

type DataItem = { name: string; value: number; color: string };

const DonutChartWithCenterLabel = ({ data }: { data: DataItem[] }) => {
  const total = data.reduce((sum, entry) => sum + entry.value, 0);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          innerRadius={40}
          outerRadius={110}
          startAngle={90}
          endAngle={-270}
          labelLine={false}
          stroke="none"
          label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="white"
          style={{ fontSize: 20, fontWeight: "bold" }}
        ></text>
        <Tooltip
          formatter={(value, name) => [`${value} %`, name]}
          contentStyle={{
            backgroundColor: "black",
            border: "none",
            color: "white",
          }}
          itemStyle={{ color: "white" }}
          labelStyle={{ color: "white" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

const UsedResourcesChart = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {Object.entries(data).map(([key, data]) => (
        <Card key={key}>
          <CardHeader>
            <CardTitle>{key}</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChartWithCenterLabel data={data} />
            <ChartLabel items={labelItems} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default UsedResourcesChart;
