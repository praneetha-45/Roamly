import React from "react";
import { Wallet, PiggyBank } from "lucide-react";
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip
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

  const budgetData = [
    { name: "Flights & Travel", value: breakdown.travel || 0, color: "#3b82f6" },
    { name: "Stay (Accommodation)", value: breakdown.accommodation || 0, color: "#818cf8" },
    { name: "Food & Meals", value: breakdown.food || 0, color: "#ec4899" },
    { name: "Sightseeing / Sights", value: breakdown.activities || 0, color: "#06b6d4" }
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
        height: "100%",
        justifyContent: "space-between"
      }}
    >
      {/* Title */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border-color)", paddingBottom: "12px" }}>
        <Wallet size={22} style={{ color: "var(--accent-color)" }} />
        <h2 style={{ fontSize: "18px", fontWeight: "800", margin: 0, color: "var(--text-primary)", fontFamily: "var(--heading)" }}>
          Budget Breakdown
        </h2>
      </div>

      {/* Chart and Details Flex Grid */}
      <div style={{ display: "flex", alignItems: "center", gap: "25px", flexWrap: "wrap", justifyContent: "space-between" }}>
        {/* Donut Chart Container */}
        <div style={{ position: "relative", width: "150px", height: "150px", display: "flex", justifyContent: "center", alignItems: "center", flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={budgetData}
                cx="50%"
                cy="50%"
                innerRadius={46}
                outerRadius={66}
                paddingAngle={4}
                dataKey="value"
              >
                {budgetData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => `₹${value.toLocaleString('en-IN')}`} 
                contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: "10px", color: "var(--text-primary)", fontSize: "12px" }}
              />
            </PieChart>
          </ResponsiveContainer>
          
          {/* Centered Total Text inside the donut hole */}
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            pointerEvents: "none"
          }}>
            <span style={{ fontSize: "10px", color: "var(--text-muted)", display: "block", textTransform: "uppercase", fontWeight: "700", letterSpacing: "0.5px" }}>
              Total
            </span>
            <strong style={{ fontSize: "15px", fontWeight: "900", color: "var(--text-primary)" }}>
              ₹{totalCost.toLocaleString("en-IN")}
            </strong>
          </div>
        </div>

        {/* Legend Details List on the right */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1, minWidth: "180px" }}>
          {budgetData.map((item, idx) => (
            <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: item.color, display: "inline-block" }} />
                <span style={{ fontWeight: "600", color: "var(--text-secondary)" }}>{item.name}</span>
              </div>
              <strong style={{ fontWeight: "800", color: "var(--text-primary)" }}>
                ₹{item.value.toLocaleString("en-IN")}
              </strong>
            </div>
          ))}
        </div>
      </div>

      {/* Savings Banner at the bottom */}
      {remaining > 0 && (
        <div 
          style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "10px", 
            background: "rgba(16, 185, 129, 0.08)", 
            border: "1px solid rgba(16, 185, 129, 0.15)",
            padding: "12px 16px", 
            borderRadius: "14px",
            color: "#10b981",
            fontSize: "13px",
            fontWeight: "700",
            marginTop: "8px"
          }}
        >
          <PiggyBank size={18} />
          <span>
            You can save up to ₹{remaining.toLocaleString("en-IN")}!
          </span>
        </div>
      )}
    </div>
  );
}

export default BudgetChartCard;
