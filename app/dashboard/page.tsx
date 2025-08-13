"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, Calendar, DollarSign, Target, TrendingUp, Users, Plus, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const managementCards = [
    {
      title: "Áreas",
      description: "Gestionar áreas organizacionales",
      icon: Building2,
      href: "/dashboard/areas",
      color: "bg-blue-500",
    },
    {
      title: "Años Estratégicos",
      description: "Crear y gestionar años estratégicos",
      icon: Calendar,
      href: "/dashboard/strategic-years",
      color: "bg-green-500",
    },
    {
      title: "Presupuestos",
      description: "Gestionar presupuestos anuales y mensuales",
      icon: DollarSign,
      href: "/dashboard/budgets",
      color: "bg-yellow-500",
    },
    {
      title: "Indicadores",
      description: "Crear y monitorear indicadores por área",
      icon: TrendingUp,
      href: "/dashboard/indicators",
      color: "bg-purple-500",
    },
    {
      title: "Objetivos (OKRs)",
      description: "Gestionar objetivos y resultados clave",
      icon: Target,
      href: "/dashboard/objectives",
      color: "bg-red-500",
    },
    {
      title: "Timeline Estratégico",
      description: "Visualizar línea de tiempo estratégica",
      icon: BarChart3,
      href: "/timeline",
      color: "bg-indigo-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-blue-800">
      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard OKRs</h1>
          <p className="text-purple-100">Gestión integral de objetivos y resultados clave</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {managementCards.map((card) => {
            const Icon = card.icon
            return (
              <Card key={card.title} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${card.color} text-white`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{card.title}</CardTitle>
                      <CardDescription className="text-sm">{card.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Link href={card.href}>
                    <Button className="w-full bg-transparent" variant="outline">
                      <Plus className="h-4 w-4 mr-2" />
                      Gestionar
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Accesos Rápidos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/dashboard/areas/create">
                <Button variant="ghost" className="w-full justify-start">
                  <Plus className="h-4 w-4 mr-2" />
                  Crear nueva área
                </Button>
              </Link>
              <Link href="/dashboard/objectives/create">
                <Button variant="ghost" className="w-full justify-start">
                  <Target className="h-4 w-4 mr-2" />
                  Crear nuevo OKR
                </Button>
              </Link>
              <Link href="/dashboard/budgets/create">
                <Button variant="ghost" className="w-full justify-start">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Crear presupuesto
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Resumen Rápido
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Áreas activas</span>
                  <span className="font-semibold">-</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">OKRs en progreso</span>
                  <span className="font-semibold">-</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Indicadores monitoreados</span>
                  <span className="font-semibold">-</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
