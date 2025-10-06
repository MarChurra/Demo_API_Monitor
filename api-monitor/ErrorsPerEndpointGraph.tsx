import React from "react";

import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Delete",
    "4xx": 5,
    "5xx": 10,
  },
  {
    name: "PUT",
    "4xx": 25,
    "5xx": 10,
  },
  {
    name: "POST",
    "4xx": 100,
    "5xx": 200,
  },
  {
    name: "Get",
    "4xx": 300,
    "5xx": 400,
  },
];

export const labelItems = [
  { color: "red", label: "4xx / Client Errors" },
  { color: "purple", label: "5xx / Server Errors" },
];

const ErrorsPerEndpointGraph = () => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip
          formatter={(value, name) => [value, name]}
          contentStyle={{
            backgroundColor: "black",
            border: "none",
            color: "white",
          }}
          itemStyle={{ color: "white" }}
          labelStyle={{ color: "white" }}
        />
        <Bar dataKey="4xx" fill="red" name="Client Errors" barSize={75} />
        <Bar dataKey="5xx" fill="purple" name="Server Errors" barSize={75} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ErrorsPerEndpointGraph;
