import { ArrowDownRight } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { Users, Eye, ShoppingCart, DollarSign } from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "$124,563",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
  },
  {
    title: "Active Users",
    value: "$8,563",
    change: "+8.5%",
    trend: "up",
    icon: Users,
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50",
    textColor: "text-purple-600",
  },
  {
    title: "Total Orders",
    value: "$2,563",
    change: "+15.5%",
    trend: "up",
    icon: ShoppingCart,
    color: "from-purple-500 to-pink-600",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-600",
  },
  {
    title: "Page Views",
    value: "$45,563",
    change: "-2.5%",
    trend: "down",
    icon: Eye,
    color: "from-orange-500 to-red-600",
    bgColor: "bg-orange-50",
    textColor: "text-orange-600",
  },
];

function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stats, index) => {
        return (
          <div
            className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border 
      border-slate-200/50 hover:shadow-xl hover:shadow-slate-200/20 
      transition-all duration-300 group"
            key={index}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600 mb-2">
                  {stats.title}
                </p>
                <p className="text-3xl font-bold text-slate-800 mb-4">
                  {stats.value}
                </p>
                <div className="flex items-center space-x-2">
                  {stats.trend === "up" ? (
                    <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-red-500" />
                  )}
                  <span
                    className={`text-sm font-semibold ${
                      stats.trend === "up" ? "text-emerald-500" : "text-red-500"
                    }`}
                  >
                    {stats.change}
                  </span>
                  <span className="text-sm text-slate-500">vs Last</span>
                </div>
              </div>
              <div
                className={`p-3 rounded-xl ${stats.bgColor} group-hover:scale-110 transition-all duration-300`}
              >
                {<stats.icon className={`w-6 h-6 ${stats.textColor}`} />}
              </div>
            </div>
            {/* Progressbar */}
            <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${stats.color} rounded-full transition-all duration-100`}
                style={{ width: stats.trend === "up" ? "75%" : "45%" }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsGrid;
