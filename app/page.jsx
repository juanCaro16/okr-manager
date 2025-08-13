import { getTimelineYears } from "@/lib/data"
import { mockOrganizationalData } from "@/lib/mock-data"
import { TimelineNavigation } from "@/components/timeline-navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function HomePage() {
  const years = getTimelineYears() // Años para la navegación de la línea de tiempo

  return (
    <div className="w-full max-w-7xl space-y-10 mx-auto">
      {/* Misión y Visión */}
      <Card className="mb-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <CardHeader>
          <CardTitle className="text-4xl font-extrabold text-center mb-4">Nuestra Estrategia</CardTitle>
          <CardDescription className="text-center text-lg text-indigo-100">
            La hoja de ruta que guía nuestro camino hacia el éxito y la innovación.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/10 p-6 rounded-lg shadow-inner">
            <h3 className="text-2xl font-bold mb-3 text-indigo-100">Misión</h3>
            <p className="text-indigo-50 text-base">{mockOrganizationalData.mission}</p>
          </div>
          <div className="bg-white/10 p-6 rounded-lg shadow-inner">
            <h3 className="text-2xl font-bold mb-3 text-indigo-100">Visión</h3>
            <p className="text-indigo-50 text-base">{mockOrganizationalData.vision}</p>
          </div>
        </CardContent>
      </Card>

      {/* La Mega */}
      <Card className="bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
        <CardHeader>
          <CardTitle className="text-2xl text-purple-800 dark:text-purple-200">La Mega</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 dark:text-gray-300">{mockOrganizationalData.mega}</p>
        </CardContent>
      </Card>

      {/* Línea de Tiempo con años clicables */}
      <TimelineNavigation years={years} yearlyData={mockOrganizationalData.yearlyData} />
    </div>
  )
}
