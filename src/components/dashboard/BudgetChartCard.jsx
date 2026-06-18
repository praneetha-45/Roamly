import React from "react";
import { PieChart as ChartIcon } from "lucide-react";
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend 
} from "recharts";

function BudgetChartCard({ breakdown = {}, budget = "" }) {
  const totalCost = (breakdown.accommodation || 0) + 
                    (breakdown.travel || 0) + 
                    (breakdown.food || 0) + 
                    (breakdown.activities || 0);

  // Dynamically estimate numeric total budget limit to show buffer analysis
  const totalLimit = budget.toLowerCase().includes("economy")
    ? totalCost + 12000
    : budget.toLowerCase().includes("luxury")
    ? totalCost + 75000
    : totalCost + 25000;

  const remaining = Math.max(0, totalLimit - totalCost);
  const percentage = Math.min(100, (totalCost / totalLimit) * 100);

  const budgetData = [
    { name: "Accommodation", value: breakdown.accommodation || 0, color: "#6366f1" },
    { name: "Flights & Travel", value: breakdown.travel || 0, color: "#a855f7" },
    { name: "Food & Meals", value: breakdown.food || 0, color: "#ec4899" },
    { name: "Activities & Spots", value: breakdown.activities || 0, color: "#3b82f6" }
  ];

  return (
    <div
      className="glass-card"
      style={{
        padding: "30px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        textAlign: "left",
      }}
    >
      {/* Title */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border-color)", paddingBottom: "12px" }}>
        <ChartIcon size={24} style={{ color: "var(--accent-color)" }} />
        <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Budget Analysis ({budget})</h2>
      </div>

      {/* Budget Engine Progress bar and figures */}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {/* Used Budget box */}
          <div style={{ background: "var(--bg-primary)", padding: "14px", borderRadius: "14px", border: "1px solid var(--border-color)" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", fontWeight: "700" }}>BUDGET USED</span>
            <strong style={{ fontSize: "20px", color: "var(--accent-color)" }}>
              {totalCost.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })}
            </strong>
          </div>

          {/* Remaining Budget box */}
          <div style={{ background: "var(--bg-primary)", padding: "14px", borderRadius: "14px", border: "1px solid var(--border-color)" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", fontWeight: "700" }}>BUDGET REMAINING</span>
            <strong style={{ fontSize: "20px", color: "#10b981" }}>
              {remaining.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })}
            </strong>
          </div>
        </div>

        {/* Budget Progress Bar */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: "700" }}>
            <span>Spending Allocation</span>
            <span>{percentage.toFixed(0)}% Used</span>
          </div>

          {/* Progress bar line */}
          <div style={{ height: "10px", width: "100%", background: "var(--bg-button)", borderRadius: "10px", overflow: "hidden" }}>
            <div 
              style={{ 
                height: "100%", 
                width: `${percentage}%`, 
                background: "linear-gradient(90deg, #6366f1, #a855f7)", 
                borderRadius: "10px", 
                boxShadow: "0 0 10px rgba(168,85,247,0.4)" 
              }} 
            />
          </div>
        </div>
      </div>

      {/* Recharts PieChart */}
      <div style={{ display: "flex", alignItems: "center", height: "220px", width: "100%", justifyContent: "center", marginTop: "5px" }}>
        <ResponsiveContainer width="95%" height="100%">
          <PieChart>
            <Pie
              data={budgetData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={72}
              paddingAngle={5}
              dataKey="value"
            >
              {budgetData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => `₹${value.toLocaleString('en-IN')}`} 
              contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: "10px", color: "var(--text-primary)" }}
            />
            <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: "11px", color: "var(--text-primary)" }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default BudgetChartCard;
