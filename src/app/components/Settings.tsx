import { Bell, Shield, Database, Monitor } from "lucide-react";

export function Settings() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Configuración</h2>
        <p className="text-sm text-[#666] mt-1">Configurar preferencias y parámetros del sistema</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
          <div className="flex items-center gap-3 mb-4">
            <Monitor className="w-5 h-5 text-[#E53935]" />
            <h3>Configuración de Pantalla</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold mb-2 block">Tema</label>
              <select className="w-full px-4 py-2 bg-gray-50 border border-[#E0E0E0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935]">
                <option>Claro</option>
                <option>Oscuro</option>
                <option>Automático</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold mb-2 block">Intervalo de Actualización</label>
              <select className="w-full px-4 py-2 bg-gray-50 border border-[#E0E0E0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935]">
                <option>1 segundo</option>
                <option>5 segundos</option>
                <option>10 segundos</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-[#E53935]" />
            <h3>Notificaciones</h3>
          </div>
          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm">Errores de robots</span>
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-[#E53935] rounded focus:ring-[#E53935]"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm">Alertas de batería baja</span>
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-[#E53935] rounded focus:ring-[#E53935]"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm">Finalización de órdenes</span>
              <input
                type="checkbox"
                className="w-4 h-4 text-[#E53935] rounded focus:ring-[#E53935]"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm">Cambios de turno</span>
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-[#E53935] rounded focus:ring-[#E53935]"
              />
            </label>
          </div>
        </div>

        <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
          <div className="flex items-center gap-3 mb-4">
            <Database className="w-5 h-5 text-[#E53935]" />
            <h3>Configuración del Sistema</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold mb-2 block">Ubicación del Almacén</label>
              <input
                type="text"
                defaultValue="Santiago, Chile"
                className="w-full px-4 py-2 bg-gray-50 border border-[#E0E0E0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935]"
              />
            </div>
            <div>
              <label className="text-sm font-semibold mb-2 block">Operador</label>
              <input
                type="text"
                defaultValue="Neogística"
                className="w-full px-4 py-2 bg-gray-50 border border-[#E0E0E0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E53935]"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[10px] border border-[#E0E0E0] p-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-5 h-5 text-[#E53935]" />
            <h3>Seguridad</h3>
          </div>
          <div className="space-y-3">
            <button className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm transition-colors">
              Cambiar Contraseña
            </button>
            <button className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm transition-colors">
              Gestionar Usuarios
            </button>
            <button className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm transition-colors">
              Ver Registro de Auditoría
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
