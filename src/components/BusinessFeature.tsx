import React from "react";
import { Bar } from "react-chartjs-2";

type LogItem = {
  type: string;
  value: string | number;
  waktu: string;
};

type BasicBusinessProps = {
  log: LogItem[];
  filterType?: string;
  chartLabel?: string;
  barColor?: string;
};

const BusinessFeature: React.FC<BasicBusinessProps> = ({
  log,
  filterType = "Barang Keluar",
  chartLabel = "Barang Keluar",
  barColor = "#0ea5e9",
}) => {
  const penjualanData = log
    .filter((item) => item.type === filterType)
    .reduce<{ [key: string]: number }>((acc, curr) => {
      acc[curr.value as string] = (acc[curr.value as string] || 0) + 1;
      return acc;
    }, {});

  const chartData = {
    labels: Object.keys(penjualanData),
    datasets: [
      {
        label: chartLabel,
        data: Object.values(penjualanData),
        backgroundColor: barColor,
      },
    ],
  };

  return <Bar data={chartData} />;
};

export default BusinessFeature;
