import { FileText, Download, Calendar } from "lucide-react";

export function Reports() {
  const reports = [
    {
      title: "Resumen de Operaciones Diarias",
      date: "28 Abr 2026",
      type: "PDF",
      size: "2.4 MB",
    },
    {
      title: "Métricas de Rendimiento Semanal",
      date: "22-28 Abr 2026",
      type: "XLSX",
      size: "1.8 MB",
    },
    {
      title: "Análisis de Eficiencia de Robots",
      date: "Abril 2026",
      type: "PDF",
      size: "3.1 MB",
    },
    {
      title: "Tendencias de Ocupación de Inventario",
      date: "Q1 2026",
      type: "XLSX",
      size: "2.2 MB",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Reportes</h2>
        <p className="text-sm text-[#666] mt-1">Generar y descargar reportes operacionales</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
          <h3 className="mb-4">Generar Nuevo Reporte</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold mb-2 block">Tipo de Reporte</label>
              <select className="w-full px-4 py-2 bg-gray-50 border border-[#E0E0E0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935]">
                <option>Resumen de Operaciones Diarias</option>
                <option>Métricas de Rendimiento Semanal</option>
                <option>Análisis de Eficiencia de Robots</option>
                <option>Tendencias de Ocupación de Inventario</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold mb-2 block">Rango de Fechas</label>
              <div className="flex items-center gap-2 px-4 py-2 border border-[#E0E0E0] rounded-lg">
                <Calendar className="w-4 h-4 text-[#666]" />
                <span className="text-sm">Últimos 7 días</span>
              </div>
            </div>
            <button className="w-full px-4 py-2 bg-[#E53935] text-white rounded-lg hover:bg-[#D32F2F] transition-colors">
              Generar Reporte
            </button>
          </div>
        </div>

        <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
          <h3 className="mb-4">Reportes Recientes</h3>
          <div className="space-y-3">
            {reports.map((report, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border border-[#E0E0E0] rounded-lg hover:border-[#E53935] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-[#666]" />
                  <div>
                    <p className="text-sm font-semibold">{report.title}</p>
                    <p className="text-xs text-[#666]">
                      {report.date} · {report.type} · {report.size}
                    </p>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Download className="w-4 h-4 text-[#666]" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
