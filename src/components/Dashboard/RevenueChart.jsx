import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

function RevenueChart() {
  const data = [
    { month: "Jan", revenue: 45000, expenses: 32000 },
    { month: "Feb", revenue: 52000, expenses: 38000 },
    { month: "Mar", revenue: 48000, expenses: 32000 },
    { month: "Apr", revenue: 35000, expenses: 63000 },
    { month: "May", revenue: 25000, expenses: 56000 },
    { month: "Jun", revenue: 49000, expenses: 55000 },
    { month: "Jul", revenue: 33000, expenses: 47000 },
    { month: "Aug", revenue: 21000, expenses: 38000 },
    { month: "Sep", revenue: 52000, expenses: 30000 },
    { month: "Oct", revenue: 84000, expenses: 43000 },
    { month: "Nov", revenue: 74000, expenses: 31000 },
    { month: "Dec", revenue: 45000, expenses: 32000 },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-b-2xl border border-slate-200/50 p-6">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Revenue Chart</h3>
          <p className="text-sm text-slate-500">
            Monthly revenue and expenses
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-gradient-to-r from-indigo-700 to-purple-600"></span>
            <span className="text-sm text-slate-600">Revenue</span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-slate-400"></span>
            <span className="text-sm text-slate-600">Expenses</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={6}>
            
            {/* Gradient tanımı */}
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4338ca" />
                <stop offset="100%" stopColor="#7c3aed" />
              </linearGradient>

              <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              stroke="#64748b"
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              stroke="#64748b"
            />

            <Tooltip
              contentStyle={{
                borderRadius: "10px",
                border: "none",
              }}
            />

            {/* Revenue */}
            <Bar
              dataKey="revenue"
              fill="url(#revenueGradient)"
              radius={[8, 8, 0, 0]}
            />

            {/* Expenses */}
            <Bar
              dataKey="expenses"
              fill="url(#expenseGradient)"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RevenueChart;