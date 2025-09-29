import React from "react";
import BarChart from "../components/BarChart";
import LineChart from "../components/LineChart";
import AreaChart from "../components/AreaChart";
import PieChart from "../components/PieChart";
import ColumnChart from "../components/ColumnChart";

const AllChartsPage = () => {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      <div>
        <h3>Bar Chart</h3>
        <BarChart />
      </div>
      <div>
        <h3>Line Chart</h3>
        <LineChart />
      </div>
      <div>
        <h3>Area Chart</h3>
        <AreaChart />
      </div>
      <div>
        <h3>Pie Chart</h3>
        <PieChart />
      </div>
      <div>
        <h3>Column Chart</h3>
        <ColumnChart />
      </div>
    </div>
  );
};

export default AllChartsPage;
