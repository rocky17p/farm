import React from "react";
import Chart from "react-apexcharts";

const ColumnChart = () => {
  const options = {
    chart: { id: "column-chart" },
    xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May"] },
  };
  const series = [{ name: "Series 1", data: [21, 22, 10, 28, 16] }];
  return <Chart options={options} series={series} type="bar" width="400" />;
};

export default ColumnChart;
