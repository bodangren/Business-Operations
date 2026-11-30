"use client";

import BarChart from "@/components/charts/BarChart";

const sales = {
  labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
  datasets: [
    { label: "Saturday", data: [120, 110, 135, 125], backgroundColor: "#1d4ed8" },
    { label: "Sunday", data: [85, 80, 90, 88], backgroundColor: "#b45309" },
  ],
};

/** @returns A comparison of Saturday and Sunday croissant sales. */
export default function WeekendSalesChart() {
  return (
    <BarChart
      data={sales}
      height={300}
      showCard={false}
      formatValue={(value) => value.toLocaleString()}
    />
  );
}
