
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const ReportsCharts = ({ dailyData, statusData, reportStats }) => {
  return (
    <section className="reports-charts-grid">
      <div className="reports-chart-card">
        <div className="reports-card-heading">
          <div>
            <h2>Weekly study activity</h2>
            <p>Completed study minutes over the last seven days</p>
          </div>
          <span className="reports-chart-badge">Last 7 days</span>
        </div>

        <div className="reports-chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={dailyData}
              margin={{ top: 15, right: 8, left: -18, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="4 4"
                vertical={false}
                stroke="#e9eaf0"
              />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#8790a2", fontSize: 11 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#8790a2", fontSize: 10 }}
              />
              <Tooltip
                cursor={{ fill: "#f5f2ff" }}
                formatter={(value) => [`${value} min`, "Study time"]}
              />
              <Bar
                dataKey="minutes"
                fill="#7651d5"
                radius={[7, 7, 0, 0]}
                maxBarSize={38}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="reports-chart-card">
        <div className="reports-card-heading">
          <div>
            <h2>Session completion</h2>
            <p>Completed versus pending sessions</p>
          </div>
        </div>

        <div className="reports-pie-container">
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                >
                  {statusData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={index === 0 ? "#2ca875" : "#e9a23b"}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="reports-no-chart-data">
              <span>No sessions in this period</span>
            </div>
          )}

          {statusData.length > 0 && (
            <div className="reports-pie-center">
              <strong>{reportStats.total}</strong>
              <span>Sessions</span>
            </div>
          )}
        </div>

        <div className="reports-chart-legend">
          <span>
            <i className="legend-green" />
            Completed ({reportStats.completed})
          </span>
          <span>
            <i className="legend-orange" />
            Pending ({reportStats.pending})
          </span>
        </div>
      </div>
    </section>
  );
};

export default ReportsCharts;
