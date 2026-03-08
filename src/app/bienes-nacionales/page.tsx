"use client";

import Link from "next/link";
import { useState } from "react";

export default function BienesNacionalesPage() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-slate-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <Link
                href="/login"
                className="text-slate-300 hover:text-white transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Cerrar Sesión
              </Link>
              <div className="h-6 w-px bg-slate-600"></div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <div>
                  <h1 className="text-xl font-bold">Bienes Nacionales</h1>
                  <p className="text-sm text-slate-400">Hospital Regional</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium">Usuario Demo</p>
                <p className="text-xs text-slate-400">Bienes Nacionales</p>
              </div>
              <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-slate-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-8">
            {[
              { name: "Dashboard", active: activeTab === "Dashboard" },
              { name: "Inventario", active: activeTab === "Inventario" },
              { name: "Solicitudes", active: activeTab === "Solicitudes" },
              { name: "Reportes", active: activeTab === "Reportes" },
            ].map((tab) => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  tab.active
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Tab */}
        {activeTab === "Dashboard" && (
          <>
            {/* Welcome Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800">
                Bienvenido al Sistema de Bienes Nacionales
              </h2>
              <p className="text-slate-600 mt-1">
                Gestiona los bienes y activos del hospital de manera eficiente
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[
                { label: "Total Bienes", value: "1,234", color: "blue" },
                { label: "Activos", value: "892", color: "green" },
                { label: "En Mantenimiento", value: "45", color: "orange" },
                { label: "De baja", value: "297", color: "red" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-xl shadow-sm p-6 border-l-4"
                  style={{
                    borderLeftColor:
                      stat.color === "blue"
                        ? "#2563eb"
                        : stat.color === "green"
                        ? "#16a34a"
                        : stat.color === "orange"
                        ? "#ea580c"
                        : "#dc2626",
                  }}
                >
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="text-3xl font-bold text-slate-800 mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                {
                  title: "Registrar Bien",
                  description: "Agregar un nuevo bien al inventario",
                  icon: "M12 6v6m0 0v6m0-6h6m-6 0H6",
                  color: "blue",
                  action: () => setActiveTab("Inventario"),
                },
                {
                  title: "Ver Inventario",
                  description: "Consultar todos los bienes registrados",
                  icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
                  color: "green",
                  action: () => setActiveTab("Inventario"),
                },
                {
                  title: "Generar Reporte",
                  description: "Crear reportes de bienes y activos",
                  icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                  color: "purple",
                  action: () => setActiveTab("Reportes"),
                },
              ].map((action) => (
                <button
                  key={action.title}
                  onClick={action.action}
                  className="bg-white rounded-xl shadow-sm p-6 text-left hover:shadow-md transition-shadow border border-slate-200"
                >
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4`}
                    style={{
                      backgroundColor:
                        action.color === "blue"
                          ? "#dbeafe"
                          : action.color === "green"
                          ? "#dcfce7"
                          : "#f3e8ff",
                    }}
                  >
                    <svg
                      className={`w-6 h-6 ${
                        action.color === "blue"
                          ? "text-blue-600"
                          : action.color === "green"
                          ? "text-green-600"
                          : "text-purple-600"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={action.icon}
                      />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-1">{action.title}</h3>
                  <p className="text-sm text-slate-500">{action.description}</p>
                </button>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="px-6 py-4 border-b border-slate-200">
                <h3 className="font-semibold text-slate-800">Actividad Reciente</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {[
                    {
                      action: "Se registró un nuevo equipo médico",
                      user: "Juan Pérez",
                      time: "Hace 2 horas",
                    },
                    {
                      action: "Se actualizó el estado de una computadora",
                      user: "María García",
                      time: "Hace 5 horas",
                    },
                    {
                      action: "Se generó reporte de inventario mensual",
                      user: "Carlos López",
                      time: "Ayer",
                    },
                    {
                      action: "Se dio de baja una impresora",
                      user: "Ana Martínez",
                      time: "Ayer",
                    },
                  ].map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0"
                    >
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-4 h-4 text-blue-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-slate-800">{activity.action}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-slate-500">{activity.user}</span>
                          <span className="text-xs text-slate-400">•</span>
                          <span className="text-xs text-slate-500">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Note for Future Development */}
            <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-amber-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-amber-800">Nota de Desarrollo</h4>
                  <p className="text-sm text-amber-700 mt-1">
                    Este es el módulo de Bienes Nacionales. En el futuro se agregarán más
                    módulos como Contabilidad, Recursos Humanos, Farmacia, etc. Cada módulo
                    tendrá su propia sección en el sistema de login.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Inventario Tab */}
        {activeTab === "Inventario" && <InventarioView />}

        {/* Solicitudes Tab */}
        {activeTab === "Solicitudes" && <SolicitudesView />}

        {/* Reportes Tab */}
        {activeTab === "Reportes" && <ReportesView />}
      </div>
    </main>
  );
}

// Componente de Vista de Inventario
function InventarioView() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const bienes = [
    { id: "BN-001", nombre: "Computadora Dell OptiPlex 7090", categoria: "Equipos de Cómputo", estado: "Activo", ubicacion: "Oficina Administración", fecha: "2024-01-15" },
    { id: "BN-002", nombre: "Impresora HP LaserJet Pro", categoria: "Equipos de Cómputo", estado: "Activo", ubicacion: "Recepción", fecha: "2024-02-20" },
    { id: "BN-003", nombre: "Escáner Fujitsu fi-7160", categoria: "Equipos de Cómputo", estado: "Mantenimiento", ubicacion: "Archivo", fecha: "2024-03-10" },
    { id: "BN-004", nombre: "Monitor Samsung 27\"", categoria: "Equipos de Cómputo", estado: "Activo", ubicacion: "Consultorio 1", fecha: "2024-01-20" },
    { id: "BN-005", nombre: "Aire Acondicionado Split 24000 BTU", categoria: "Climatización", estado: "Activo", ubicacion: "Sala de Reuniones", fecha: "2023-11-05" },
    { id: "BN-006", nombre: "Cama Hospitalaria Electrónica", categoria: "Mobiliario Clínico", estado: "Activo", ubicacion: "Habitación 101", fecha: "2023-08-12" },
    { id: "BN-007", nombre: "Silla de Ruedas", categoria: "Mobiliario Clínico", estado: "Activo", ubicacion: "Urgencias", fecha: "2023-09-25" },
    { id: "BN-008", nombre: "Proyector Epson PowerLite", categoria: "Equipos de Audiovisual", estado: "De baja", ubicacion: "Auditorio", fecha: "2022-06-15" },
  ];
  
  const filteredBienes = bienes.filter(bien => 
    bien.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bien.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bien.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200">
      <div className="px-6 py-4 border-b border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h3 className="font-semibold text-slate-800 text-lg">Inventario de Bienes</h3>
          <div className="flex gap-2">
            <button 
              onClick={() => alert("Función de exportar coming soon")}
              className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Exportar
            </button>
            <button 
              onClick={() => alert("Función de registrar bien coming soon")}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Nuevo Bien
            </button>
          </div>
        </div>
      </div>
      
      {/* Search */}
      <div className="p-4 border-b border-slate-200">
        <div className="relative">
          <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Buscar por nombre, ID o categoría..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Nombre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Categoría</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Estado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Ubicación</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Fecha</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredBienes.map((bien) => (
              <tr key={bien.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{bien.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{bien.nombre}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{bien.categoria}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    bien.estado === "Activo" ? "bg-green-100 text-green-800" :
                    bien.estado === "Mantenimiento" ? "bg-orange-100 text-orange-800" :
                    "bg-red-100 text-red-800"
                  }`}>
                    {bien.estado}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{bien.ubicacion}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{bien.fecha}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                  <button className="text-blue-600 hover:text-blue-800 mr-3">Editar</button>
                  <button className="text-red-600 hover:text-red-800">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Componente de Vista de Solicitudes
function SolicitudesView() {
  const [solicitudes] = useState([
    { id: "SOL-001", tipo: "Traslado", bien: "Computadora Dell OptiPlex", solicitante: "Dr. Juan Pérez", estado: "Pendiente", fecha: "2024-03-08" },
    { id: "SOL-002", tipo: "Mantenimiento", bien: "Impresora HP LaserJet", solicitante: "María García", estado: "Aprobada", fecha: "2024-03-07" },
    { id: "SOL-003", tipo: "Baja", bien: "Proyector Epson", solicitante: "Carlos López", estado: "Rechazada", fecha: "2024-03-06" },
    { id: "SOL-004", tipo: "Adquisición", bien: "Monitor Samsung 27\"", solicitante: "Ana Martínez", estado: "Pendiente", fecha: "2024-03-05" },
    { id: "SOL-005", tipo: "Traslado", bien: "Cama Hospitalaria", solicitante: "Dr. Pedro Sánchez", estado: "Aprobada", fecha: "2024-03-04" },
  ]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200">
      <div className="px-6 py-4 border-b border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h3 className="font-semibold text-slate-800 text-lg">Solicitudes de Bienes</h3>
          <button 
            onClick={() => alert("Función de nueva solicitud coming soon")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Nueva Solicitud
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tipo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Bien</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Solicitante</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Estado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Fecha</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {solicitudes.map((sol) => (
              <tr key={sol.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{sol.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{sol.tipo}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{sol.bien}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{sol.solicitante}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    sol.estado === "Aprobada" ? "bg-green-100 text-green-800" :
                    sol.estado === "Pendiente" ? "bg-yellow-100 text-yellow-800" :
                    "bg-red-100 text-red-800"
                  }`}>
                    {sol.estado}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{sol.fecha}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                  <button className="text-blue-600 hover:text-blue-800 mr-3">Ver</button>
                  <button className="text-green-600 hover:text-green-800">Aprobar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Componente de Vista de Reportes
function ReportesView() {
  const reportes = [
    { id: "REP-001", titulo: "Inventario General 2024", tipo: "Inventario", fecha: "2024-03-01", estado: "Completado" },
    { id: "REP-002", titulo: "Bienes de Baja - Febrero 2024", tipo: "Baja", fecha: "2024-02-28", estado: "Completado" },
    { id: "REP-003", titulo: "Estado de Mantenimiento", tipo: "Mantenimiento", fecha: "2024-02-25", estado: "Completado" },
    { id: "REP-004", titulo: "Resumen por Categoría", tipo: "Inventario", fecha: "2024-02-20", estado: "Completado" },
    { id: "REP-005", titulo: "Bienes por Ubicación", tipo: "Inventario", fecha: "2024-02-15", estado: "Completado" },
  ];

  return (
    <div className="space-y-6">
      {/* Generar Reporte */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-800 text-lg mb-4">Generar Nuevo Reporte</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Reporte</label>
            <select className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>Inventario General</option>
              <option>Bienes por Estado</option>
              <option>Bienes por Categoría</option>
              <option>Bienes por Ubicación</option>
              <option>Historial de Movimientos</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Fecha Inicio</label>
            <input type="date" className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Fecha Fin</label>
            <input type="date" className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <button 
            onClick={() => alert("Generando reporte...")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Generar Reporte
          </button>
          <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
            Cancelar
          </button>
        </div>
      </div>

      {/* Reportes Recientes */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="font-semibold text-slate-800 text-lg">Reportes Generados</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Título</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tipo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Fecha</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {reportes.map((rep) => (
                <tr key={rep.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{rep.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{rep.titulo}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{rep.tipo}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{rep.fecha}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                      {rep.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <button className="text-blue-600 hover:text-blue-800 mr-3">Descargar</button>
                    <button className="text-slate-600 hover:text-slate-800">Ver</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
