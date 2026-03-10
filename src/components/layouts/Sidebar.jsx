import {
  BarChart3,
  ChevronDown,
  Box,
  Calendar,
  Settings,
  FileText,
  AppWindow,
  ShoppingBag,
  Users,
  LayoutDashboard,
  Zap,
} from "lucide-react";

import { useState } from "react";

const menuItems = [
  {
    id: "dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    active: true,
    badge: "New",
  },
  {
    id: "analytics",
    icon: BarChart3,
    label: "Analytics",
    submenu: [
      { id: "overview", label: "Overview" },
      { id: "reports", label: "Reports" },
      { id: "insights", label: "Insights" },
    ],
  },
  {
    id: "users",
    icon: Users,
    label: "Users",
    count: "2.4k",
    submenu: [
      { id: "all-users", label: "Overview" },
      { id: "roles", label: "Roles & Permissions" },
      { id: "activity", label: "User Activity" },
    ],
  },
  {
    id: "ecommerce",
    icon: ShoppingBag,
    label: "E-commerce",
    submenu: [
      { id: "all-users", label: "Overview" },
      { id: "roles", label: "Roles & Permissions" },
      { id: "activity", label: "User Activity" },
    ],
  },
  {
    id: "inventory",
    icon: Box,
    label: "Inventory",
    count: "847",
  },
  {
    id: "transactions",
    icon: AppWindow,
    label: "Transactions",
  },
  {
    id: "calendar",
    icon: Calendar,
    label: "Calendar",
  },
  {
    id: "reports",
    icon: FileText,
    label: "Reports",
  },
  {
    id: "settings",
    icon: Settings,
    label: "Settings",
  },
];

function Sidebar({ collapsed, onToggle, currentPage, onPageChange }) {
  const [expandedItems, setExpandedItems] = useState(new Set(["analytics"]));

  const toggleExpanded = (itemid) => {
    const newExpanded = new Set(expandedItems);

    if (newExpanded.has(itemid)) {
      newExpanded.delete(itemid);
    } else {
      newExpanded.add(itemid);
    }

    setExpandedItems(newExpanded);
  };

  return (
    <div
      className={`${
        collapsed ? "w-20" : "w-72"
      } transition-all duration-300 ease-in-out 
      bg-white/80 border-r border-slate-200/50 flex 
      flex-col relative z-10`}
    >
      <div className="p-6 border-b border-slate-200/50 flex items-center space-x-3">
        {/* Logo */}
        <div
          className="w-10 h-10 bg-gradient-to-r from-blue-600
      to-purple-600 rounded-xl flex items-center 
      justify-center shadow-lg"
        >
          <Zap className="w-6 h-6 text-white" />
        </div>

        {/* Conditional Rendering */}
        {!collapsed && (
          <div>
            <h1 className="text-xl font-bold text-slate-800">Nexus</h1>
            <p className="text-xs text-slate-500">Admin Panel</p>
          </div>
        )}
      </div>

      {/* Navigation I will display Dynamic Menus */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          return (
            <div key={item.id}>
              <button
                className={`w-full flex items-center justify-between p-3 
              rounded-xl transition-all duration-200 ${
                currentPage === item.id || item.active
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
                onClick={() => {
                  if (item.submenu) {
                    toggleExpanded(item.id);
                  } else {
                    onPageChange(item.id);
                  }
                }}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className={`w-5 h-5`} />
                  {/* Conditional Rendering */}
                  {!collapsed && (
                    <>
                      <span classame="font-medium ml-2">{item.label}</span>
                      {item.badge && (
                        <span
                          className="px-2 py-1 text-xs bg-red-500 
                        text-white- rounded-full"
                        >
                          {item.badge}
                        </span>
                      )}
                      {item.count && (
                        <span
                          className="px-2 py-1 text-xs bg-slate-200 
                      text-slate-600 rounded-full"
                        >
                          {item.count}
                        </span>
                      )}
                    </>
                  )}
                </div>

                {!collapsed && item.submenu && (
                  <ChevronDown
                    className={`w-4 h-4 text transition-transform`}
                  />
                )}
              </button>

              {/* Sub Menus */}
              {!collapsed && item.submenu && expandedItems.has(item.id) && (
                <div className="ml-8 mt-2 space-y-1">
                  {item.submenu.map((subitem) => {
                    return (
                      <button
                        className="w-full text-left p-2 text-sm 
                      text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-all"
                      >
                        {subitem.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User Profile */}
      {!collapsed && (
        <div className="p-4 border-t border-slate-200/50">
          <div
            className="flex items-center space-x-3 p-3 rounded-xl
         bg-slate-50"
          >
            <img
              src="src/images/profile.png"
              alt="user"
              className="w-10 h-10 rounded-full ring-2 ring-blue-500"
            />
            <div className="flex-1 min-w-0">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate">
                  Alex Johnson
                </p>
                <p className="text-xs text-slate-500 truncate">Administrator</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sidebar;
