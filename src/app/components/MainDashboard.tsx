import { TrendingUp, TrendingDown } from "lucide-react";

export function MainDashboard() {
  const kpis = [
    { label: "Ocupación de Grilla", value: "78%", trend: "up", change: "+3%" },
    { label: "Robots Activos", value: "8", trend: "neutral", change: "8/8" },
    { label: "Bins Totales", value: "487", trend: "up", change: "+12" },
    { label: "Eficiencia Sistema", value: "94%", trend: "up", change: "+2%" },
  ];


  const gridData = Array.from({ length: 12 }, (_, y) =>
    Array.from({ length: 10 }, (_, x) => ({
      x,
      y,
      occupancy: Math.random() * 100,
      hasRobot: Math.random() > 0.85,
      robotId: Math.random() > 0.85 ? `R-00${Math.floor(Math.random() * 8) + 1}` : null,
    }))
  );

  const getOccupancyColor = (occupancy: number) => {
    if (occupancy < 20) return "#FFECB3";
    if (occupancy < 40) return "#FFD54F";
    if (occupancy < 60) return "#FFA726";
    if (occupancy < 80) return "#FF7043";
    return "#B71C1C";
  };

  return (
    <div className="p-6 space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="bg-white rounded-[10px] border border-[#E0E0E0] p-6"
          >
            <p className="text-[13px] text-[#666] mb-2">{kpi.label}</p>
            <div className="flex items-end justify-between">
              <span className="text-[36px] font-semibold leading-none">
                {kpi.value}
              </span>
              <div
                className={`flex items-center gap-1 text-sm ${
                  kpi.trend === "up"
                    ? "text-green-600"
                    : kpi.trend === "down"
                    ? "text-[#E53935]"
                    : "text-[#666]"
                }`}
              >
                {kpi.trend === "up" && <TrendingUp className="w-4 h-4" />}
                {kpi.trend === "down" && <TrendingDown className="w-4 h-4" />}
                <span>{kpi.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Grid Heatmap */}
      <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
        <h3 className="mb-4">Vista de Grilla — Mapa de Ocupación</h3>
        <div className="aspect-[10/12] max-w-3xl mx-auto">
          <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(10, 1fr)` }}>
            {gridData.map((row, y) =>
              row.map((cell, x) => (
                <div
                  key={`${x}-${y}`}
                  className="aspect-square rounded relative"
                  style={{ backgroundColor: getOccupancyColor(cell.occupancy) }}
                >
                  {cell.hasRobot && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-3/4 h-3/4 rounded-full bg-[#1E88E5] border-2 border-white flex items-center justify-center text-white text-[8px] font-semibold">
                        {cell.robotId?.slice(-1)}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#FFECB3" }} />
            <span>0-20%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#FFD54F" }} />
            <span>20-40%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#FFA726" }} />
            <span>40-60%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#FF7043" }} />
            <span>60-80%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#B71C1C" }} />
            <span>80-100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
