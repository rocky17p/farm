import React from "react";
import Chart from "react-apexcharts";

const PieChart = () => {
  const series = [44, 55, 41, 17];
  const options = { labels: ["Apple", "Mango", "Orange", "Banana"] };
  return <Chart options={options} series={series} type="pie" width="400" />;
};

export default PieChart;
 