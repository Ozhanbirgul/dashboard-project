import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

function SalesChart() {
  const data = [
    { name: "Electronics", value: 45, color: "#3b82f6" },
    { name: "Clothing", value: 30, color: "#8b5cf6" },
    { name: "Books", value: 15, color: "#10b981" },
    { name: "Other", value: 10, color: "#f59e0b" },
  ];

  return (
    <div
      className="bg-white backdrop-blur-xl rounded-b-2xl p-6 border
      border-slate-200/50"
    >
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-800">Sales by Category</h3>
        <p className="text-sm text-slate-500">Product Distribution</p>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={4}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "none",
                borderRadius: "12px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3">
        {data.map((item, index) => {
          return (
            <div className="flex items-center justify-between" key={index}>
              <div className="flex items-center space-x-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: item.color,
                  }}
                ></div>
                <span className="text-sm text-slate-600">{item.name}</span>
              </div>
              <div className="text-sm font-semibold text-slate-800">
                {item.value}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SalesChart;
