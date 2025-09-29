import React from "react";
import Chart from "react-apexcharts";

const LineChart = () => {
  const options = { chart: { id: "line-chart" }, xaxis: { categories: [1991, 1992, 1993, 1994, 1995] } };
  const series = [{ name: "Series 1", data: [10, 41, 35, 51, 49] }];
  return <Chart options={options} series={series} type="line" width="400" />;
};

export default LineChart;
