import Link from "next/link";

export default function BienesNacionalesPage() {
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
              { name: "Dashboard", active: true },
              { name: "Inventario", active: false },
              { name: "Solicitudes", active: false },
              { name: "Reportes", active: false },
            ].map((tab) => (
              <button
                key={tab.name}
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
            },
            {
              title: "Ver Inventario",
              description: "Consultar todos los bienes registrados",
              icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
              color: "green",
            },
            {
              title: "Generar Reporte",
              description: "Crear reportes de bienes y activos",
              icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
              color: "purple",
            },
          ].map((action) => (
            <button
              key={action.title}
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
                Este es el módulo de Bienes Nationals. En el futuro se agregarán más
                módulos como Contabilidad, Recursos Humanos, Farmacia, etc. Cada módulo
                tendrá su propia sección en el sistema de login.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
