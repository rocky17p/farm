import React from "react";
import Chart from "react-apexcharts";

const AreaChart = () => {
  const options = { chart: { id: "area-chart" }, xaxis: { categories: [1991, 1992, 1993, 1994, 1995] } };
  const series = [{ name: "Series 1", data: [31, 40, 28, 51, 42] }];
  return <Chart options={options} series={series} type="area" width="400" />;
};

export default AreaChart;
