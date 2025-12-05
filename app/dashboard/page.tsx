export default function DashboardPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          ¡Bienvenido!
        </h1>
        <p className="text-gray-600 mb-6">Has iniciado sesión correctamente.</p>
        <a 
          href="/"
          className="text-blue-600 hover:underline"
        >
          Volver al login
        </a>
      </div>
    </main>
  )
}
