import { useState } from "react";
import { Play, Download, Upload, Cpu } from "lucide-react";
import { AutoStoreGrid3D } from "./AutoStoreGrid3D";

export function SimulationControl() {
  const [gridSize, setGridSize] = useState(12);
  const [robotCount, setRobotCount] = useState(8);
  const [occupancy, setOccupancy] = useState(78);
  const [shift, setShift] = useState("picking");
  const [policy, setPolicy] = useState("optimized");

  const policies = [
    { value: "fifo", label: "FIFO (Primero en Entrar, Primero en Salir)" },
    { value: "optimized", label: "Optimizado (Basado en Distancia)" },
    { value: "random", label: "Selección Aleatoria" },
    { value: "custom", label: "Script Personalizado" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Simulación — Control de Escenarios</h2>
          <p className="text-sm text-[#666] mt-1">Probar políticas de picking y estrategias de optimización en un entorno seguro</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded-lg">
          <Cpu className="w-4 h-4 text-green-600" />
          <span className="text-sm text-green-700 font-semibold">NVIDIA Omniverse Conectado</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Panel - Controls */}
        <div className="space-y-6">
          <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
            <h3 className="mb-6">Parámetros del Escenario</h3>

            <div className="space-y-6">
              {/* Grid Size */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold">Tamaño de Grilla</label>
                  <span className="text-sm text-[#666]">{gridSize}×{gridSize}</span>
                </div>
                <input
                  type="range"
                  min="8"
                  max="20"
                  value={gridSize}
                  onChange={(e) => setGridSize(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#E53935]"
                />
                <div className="flex justify-between text-xs text-[#666] mt-1">
                  <span>8×8</span>
                  <span>20×20</span>
                </div>
              </div>

              {/* Robot Count */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold">Robots</label>
                  <span className="text-sm text-[#666]">{robotCount}</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="16"
                  value={robotCount}
                  onChange={(e) => setRobotCount(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#E53935]"
                />
                <div className="flex justify-between text-xs text-[#666] mt-1">
                  <span>4</span>
                  <span>16</span>
                </div>
              </div>

              {/* Occupancy */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold">Ocupación</label>
                  <span className="text-sm text-[#666]">{occupancy}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="95"
                  value={occupancy}
                  onChange={(e) => setOccupancy(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#E53935]"
                />
                <div className="flex justify-between text-xs text-[#666] mt-1">
                  <span>20%</span>
                  <span>95%</span>
                </div>
              </div>

              {/* Shift Toggle */}
              <div>
                <label className="text-sm font-semibold mb-3 block">Modo de Turno</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShift("picking")}
                    className={`flex-1 py-2 px-4 rounded-lg text-sm transition-colors ${
                      shift === "picking"
                        ? "bg-[#F9A825] text-[#212121]"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Picking (Día)
                  </button>
                  <button
                    onClick={() => setShift("restocking")}
                    className={`flex-1 py-2 px-4 rounded-lg text-sm transition-colors ${
                      shift === "restocking"
                        ? "bg-[#1E88E5] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Reabastecimiento (Noche)
                  </button>
                </div>
              </div>

              {/* Picking Policy */}
              <div>
                <label className="text-sm font-semibold mb-3 block">Política de Picking</label>
                <select
                  value={policy}
                  onChange={(e) => setPolicy(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50 border border-[#E0E0E0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:border-transparent"
                >
                  {policies.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors">
              <Upload className="w-4 h-4" />
              <span className="text-sm">Cargar</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-[#E53935] hover:bg-[#D32F2F] text-white rounded-lg transition-colors">
              <Play className="w-4 h-4" />
              <span className="text-sm">Ejecutar Demo</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              <span className="text-sm">Exportar</span>
            </button>
          </div>
        </div>

        {/* Right Panel - 3D Preview */}
        <div className="space-y-6">
          <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Visualización 3D</h3>
              <div className="bg-green-50 px-2 py-1 rounded text-xs text-green-700">
                Vista en Vivo
              </div>
            </div>
            <div className="aspect-square bg-gray-900 rounded-lg overflow-hidden relative">
              <AutoStoreGrid3D
                gridSize={gridSize}
                robotCount={robotCount}
                occupancy={occupancy}
                shift={shift}
              />
              <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-2 rounded-lg text-xs backdrop-blur-sm">
                <p>NVIDIA Omniverse</p>
              </div>
            </div>
          </div>

          {/* Scenario Info */}
          <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
            <h4 className="mb-4">Escenario Actual</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#666]">Celdas Totales</span>
                <span className="font-semibold">{gridSize * gridSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666]">Robots Activos</span>
                <span className="font-semibold">{robotCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666]">Bins Esperados</span>
                <span className="font-semibold">{Math.floor(gridSize * gridSize * (occupancy / 100))}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666]">Modo de Turno</span>
                <span className="font-semibold capitalize">{shift === "picking" ? "Picking" : "Reabastecimiento"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666]">Política</span>
                <span className="font-semibold">{policies.find((p) => p.value === policy)?.label}</span>
              </div>
            </div>
          </div>

          {/* Preset Scenarios */}
          <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
            <h4 className="mb-3">Escenarios Predefinidos</h4>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 border border-[#E0E0E0] rounded-lg hover:border-[#E53935] hover:bg-[#E53935]/5 transition-colors">
                <p className="text-sm font-semibold">Black Friday Pico</p>
                <p className="text-xs text-[#666]">16 robots · 95% ocupación · grilla 20×20</p>
              </button>
              <button className="w-full text-left px-3 py-2 border border-[#E0E0E0] rounded-lg hover:border-[#E53935] hover:bg-[#E53935]/5 transition-colors">
                <p className="text-sm font-semibold">Operaciones Normales</p>
                <p className="text-xs text-[#666]">8 robots · 75% ocupación · grilla 12×12</p>
              </button>
              <button className="w-full text-left px-3 py-2 border border-[#E0E0E0] rounded-lg hover:border-[#E53935] hover:bg-[#E53935]/5 transition-colors">
                <p className="text-sm font-semibold">Temporada Baja</p>
                <p className="text-xs text-[#666]">4 robots · 45% ocupación · grilla 10×10</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
