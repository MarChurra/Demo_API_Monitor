import React from "react";

type labelItem = {
  color: string;
  label: string;
};

type ChartLabelProps = {
  items: labelItem[];
};

const ChartLabel: React.FC<ChartLabelProps> = ({ items }) => {
  return (
    <div className="flex flex-wrap gap-6 mt-4 text-sm text-muted-foreground">
      {items.map((item: labelItem, index: number) => (
        <div key={index} className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full border"
            style={{ backgroundColor: item.color }}
          ></div>
          <span className="text-sm">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default ChartLabel;
