import { useState } from "react";
import { Battery, MapPin, Clock } from "lucide-react";

export function GridMonitor() {
  const [selectedRobot, setSelectedRobot] = useState("R-001");

  const robots = [
    { id: "R-001", state: "moving", battery: 87, x: 3, y: 5, task: "Moviendo a bin G-42", eta: "12s" },
    { id: "R-002", state: "picking", battery: 92, x: 7, y: 2, task: "Recuperando bin K-18", eta: "8s" },
    { id: "R-003", state: "moving", battery: 78, x: 1, y: 8, task: "Moviendo a bin D-91", eta: "15s" },
    { id: "R-004", state: "idle", battery: 95, x: 9, y: 6, task: "Esperando asignación", eta: "—" },
    { id: "R-005", state: "picking", battery: 65, x: 5, y: 4, task: "Recuperando bin M-34", eta: "5s" },
    { id: "R-006", state: "moving", battery: 88, x: 2, y: 1, task: "Retornando a puerto", eta: "20s" },
    { id: "R-007", state: "idle", battery: 100, x: 8, y: 9, task: "Esperando asignación", eta: "—" },
    { id: "R-008", state: "moving", battery: 73, x: 6, y: 7, task: "Moviendo a bin H-56", eta: "10s" },
  ];

  const gridData = Array.from({ length: 10 }, (_, y) =>
    Array.from({ length: 12 }, (_, x) => ({
      x,
      y,
      height: Math.floor(Math.random() * 5) + 1,
      robot: robots.find((r) => r.x === x && r.y === y),
    }))
  );

  const getRobotColor = (state: string) => {
    if (state === "moving") return "#1E88E5";
    if (state === "picking") return "#F9A825";
    return "#9E9E9E";
  };

  const selectedRobotData = robots.find((r) => r.id === selectedRobot);

  return (
    <div className="p-6 space-y-6">
      {/* Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-4">
          <p className="text-[13px] text-[#666] mb-1">Total Bins</p>
          <p className="text-2xl font-semibold">487</p>
        </div>
        <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-4">
          <p className="text-[13px] text-[#666] mb-1">Celdas Vacías</p>
          <p className="text-2xl font-semibold">42</p>
        </div>
        <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-4">
          <p className="text-[13px] text-[#666] mb-1">Tasa de Ocupación</p>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#E53935]" style={{ width: "78%" }} />
            </div>
            <span className="text-2xl font-semibold">78%</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Grid View */}
        <div className="flex-1 bg-white rounded-[10px] border border-[#E0E0E0] p-6">
          <h3 className="mb-4">Vista de Grilla — Altura de Pilas de Bins</h3>
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(12, 1fr)` }}>
              {gridData.map((row) =>
                row.map((cell) => (
                  <div
                    key={`${cell.x}-${cell.y}`}
                    className="aspect-square relative rounded bg-gray-100 border border-gray-200"
                  >
                    {/* Bin Stack Visualization */}
                    <div className="absolute inset-0 flex items-end justify-center p-1">
                      <div className="flex items-end gap-0.5 h-full">
                        {Array.from({ length: cell.height }).map((_, i) => (
                          <div
                            key={i}
                            className="w-1.5 bg-gradient-to-t from-gray-400 to-gray-300 rounded-sm"
                            style={{ height: `${((i + 1) / 5) * 100}%` }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Robot */}
                    {cell.robot && (
                      <div
                        className="absolute inset-0 flex items-center justify-center cursor-pointer"
                        onClick={() => setSelectedRobot(cell.robot!.id)}
                      >
                        <div
                          className="w-3/4 h-3/4 rounded-full border-2 border-white flex items-center justify-center text-white text-[9px] font-semibold shadow-lg"
                          style={{ backgroundColor: getRobotColor(cell.robot.state) }}
                        >
                          {cell.robot.id.slice(-1)}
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
              <div className="w-4 h-4 rounded-full bg-[#1E88E5]" />
              <span>En Movimiento</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#F9A825]" />
              <span>Recogiendo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#9E9E9E]" />
              <span>Inactivo</span>
            </div>
          </div>
        </div>

        {/* Robot Detail Panel */}
        <div className="w-full lg:w-80 space-y-4">
          <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
            <h3 className="mb-4">Detalle del Robot</h3>

            {selectedRobotData && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-semibold">{selectedRobotData.id}</span>
                  <span
                    className="px-3 py-1 rounded-full text-sm text-white"
                    style={{ backgroundColor: getRobotColor(selectedRobotData.state) }}
                  >
                    {selectedRobotData.state === "moving" ? "En Movimiento" : selectedRobotData.state === "picking" ? "Recogiendo" : "Inactivo"}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Battery className="w-5 h-5 text-[#666]" />
                    <span className="text-[#666]">Batería</span>
                    <span className="ml-auto font-semibold">{selectedRobotData.battery}%</span>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="w-5 h-5 text-[#666]" />
                    <span className="text-[#666]">Posición</span>
                    <span className="ml-auto font-semibold">
                      ({selectedRobotData.x}, {selectedRobotData.y})
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="w-5 h-5 text-[#666]" />
                    <span className="text-[#666]">ETA</span>
                    <span className="ml-auto font-semibold">{selectedRobotData.eta}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-[13px] text-[#666] mb-1">Tarea Actual</p>
                  <p className="text-sm">{selectedRobotData.task}</p>
                </div>
              </div>
            )}
          </div>

          {/* All Robots List */}
          <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
            <h4 className="mb-3">Todos los Robots</h4>
            <div className="space-y-2">
              {robots.map((robot) => (
                <div
                  key={robot.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedRobot === robot.id
                      ? "bg-[#E53935]/10 border border-[#E53935]"
                      : "border border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedRobot(robot.id)}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm">{robot.id}</span>
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: getRobotColor(robot.state) }}
                    />
                  </div>
                  <p className="text-xs text-[#666] mt-1">{robot.battery}% · ({robot.x}, {robot.y})</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
