import React from "react";
import Chart from "react-apexcharts";

const BarChart = () => {
  const options = {
    chart: { id: "bar-chart" },
    xaxis: { categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999] }
  };
  const series = [{ name: "Series 1", data: [30, 40, 45, 50, 49, 60, 70, 91] }];
  return <Chart options={options} series={series} type="bar" width="400" />;
};

export default BarChart;
