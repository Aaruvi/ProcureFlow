
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
];

function ReportCharts({
  spendingData = [],
  orderStatusData = [],
  inventoryCategoryData = [],
}) {
  return (
    <div className="report-charts-grid">

      {/* Monthly Spending Chart */}
      <div className="report-chart-card spending-chart">
        <div className="report-chart-header">
          <div>
            <h3>Monthly Spending</h3>
            <p>Purchase spending throughout the year</p>
          </div>
        </div>

        <div className="report-chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={spendingData}>
              <defs>
                <linearGradient
                  id="spendingGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#2563eb"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="#2563eb"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis dataKey="month" />

              <YAxis
                tickFormatter={(value) =>
                  `₹${(value / 1000).toFixed(0)}k`
                }
              />

              <Tooltip
                formatter={(value) => [
                  `₹${Number(value).toLocaleString("en-IN")}`,
                  "Spending",
                ]}
              />

              <Area
                type="monotone"
                dataKey="amount"
                stroke="#2563eb"
                strokeWidth={3}
                fill="url(#spendingGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Purchase Order Status Chart */}
      <div className="report-chart-card">
        <div className="report-chart-header">
          <div>
            <h3>Purchase Order Status</h3>
            <p>Orders grouped by current status</p>
          </div>
        </div>

        <div className="report-chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={orderStatusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                innerRadius={55}
                paddingAngle={4}
                label
              >
                {orderStatusData.map((entry, index) => (
                  <Cell
                    key={`order-status-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Inventory Category Chart */}
      <div className="report-chart-card inventory-chart">
        <div className="report-chart-header">
          <div>
            <h3>Inventory by Category</h3>
            <p>Available stock quantity by category</p>
          </div>
        </div>

        <div className="report-chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={inventoryCategoryData}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis dataKey="category" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="quantity"
                name="Stock Quantity"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}

export default ReportCharts;
