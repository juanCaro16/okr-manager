"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DollarSign, ArrowLeft, Calendar } from "lucide-react"
import Link from "next/link"
import Swal from "sweetalert2"

export default function BudgetsPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [budgetType, setBudgetType] = useState<"annual" | "monthly">("annual")
  const [annualFormData, setAnnualFormData] = useState({
    year: "",
    total_amount: "",
  })
  const [monthlyFormData, setMonthlyFormData] = useState({
    year_budget_id: "",
    month: "",
    amount: "",
  })

  const handleAnnualSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch(`http://localhost:10101/year-budget/crear/year/${annualFormData.year}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          total_amount: Number.parseFloat(annualFormData.total_amount),
        }),
      })

      if (response.ok) {
        await Swal.fire({
          title: "¡Presupuesto anual creado!",
          text: "El presupuesto se ha creado correctamente",
          icon: "success",
          confirmButtonColor: "#8b5cf6",
        })

        setAnnualFormData({ year: "", total_amount: "" })
      } else {
        throw new Error("Error al crear el presupuesto")
      }
    } catch (error) {
      await Swal.fire({
        title: "Error",
        text: "No se pudo crear el presupuesto anual",
        icon: "error",
        confirmButtonColor: "#8b5cf6",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleMonthlySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("http://localhost:10101/year-budget-month/crear", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          year_budget_id: Number.parseInt(monthlyFormData.year_budget_id),
          month: Number.parseInt(monthlyFormData.month),
          amount: Number.parseFloat(monthlyFormData.amount),
        }),
      })

      if (response.ok) {
        await Swal.fire({
          title: "¡Presupuesto mensual creado!",
          text: "El presupuesto mensual se ha creado correctamente",
          icon: "success",
          confirmButtonColor: "#8b5cf6",
        })

        setMonthlyFormData({ year_budget_id: "", month: "", amount: "" })
      } else {
        throw new Error("Error al crear el presupuesto mensual")
      }
    } catch (error) {
      await Swal.fire({
        title: "Error",
        text: "No se pudo crear el presupuesto mensual",
        icon: "error",
        confirmButtonColor: "#8b5cf6",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleAnnualChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAnnualFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleMonthlyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMonthlyFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const months = [
    { value: "1", label: "Enero" },
    { value: "2", label: "Febrero" },
    { value: "3", label: "Marzo" },
    { value: "4", label: "Abril" },
    { value: "5", label: "Mayo" },
    { value: "6", label: "Junio" },
    { value: "7", label: "Julio" },
    { value: "8", label: "Agosto" },
    { value: "9", label: "Septiembre" },
    { value: "10", label: "Octubre" },
    { value: "11", label: "Noviembre" },
    { value: "12", label: "Diciembre" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-blue-800 p-6">
      <div className="container mx-auto">
        <div className="mb-6 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="outline" size="sm" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver al Dashboard
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white">Gestión de Presupuestos</h1>
            <p className="text-purple-100">Crear y administrar presupuestos anuales y mensuales</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex gap-2">
            <Button
              variant={budgetType === "annual" ? "default" : "outline"}
              onClick={() => setBudgetType("annual")}
              className={budgetType === "annual" ? "" : "bg-white/10 border-white/20 text-white hover:bg-white/20"}
            >
              <DollarSign className="h-4 w-4 mr-2" />
              Presupuesto Anual
            </Button>
            <Button
              variant={budgetType === "monthly" ? "default" : "outline"}
              onClick={() => setBudgetType("monthly")}
              className={budgetType === "monthly" ? "" : "bg-white/10 border-white/20 text-white hover:bg-white/20"}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Presupuesto Mensual
            </Button>
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          {budgetType === "annual" ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Crear Presupuesto Anual
                </CardTitle>
                <CardDescription>Define el presupuesto total para un año específico</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAnnualSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="year">Año</Label>
                    <Input
                      id="year"
                      name="year"
                      type="number"
                      value={annualFormData.year}
                      onChange={handleAnnualChange}
                      placeholder="2024"
                      min="2020"
                      max="2030"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="total_amount">Monto Total (COP)</Label>
                    <Input
                      id="total_amount"
                      name="total_amount"
                      type="number"
                      value={annualFormData.total_amount}
                      onChange={handleAnnualChange}
                      placeholder="1500000000"
                      step="0.01"
                      required
                    />
                  </div>

                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? "Creando..." : "Crear Presupuesto Anual"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Crear Presupuesto Mensual
                </CardTitle>
                <CardDescription>Asigna presupuesto a un mes específico de un año</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleMonthlySubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="year_budget_id">ID del Presupuesto Anual</Label>
                    <Input
                      id="year_budget_id"
                      name="year_budget_id"
                      type="number"
                      value={monthlyFormData.year_budget_id}
                      onChange={handleMonthlyChange}
                      placeholder="1"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="month">Mes</Label>
                    <Select
                      value={monthlyFormData.month}
                      onValueChange={(value) => setMonthlyFormData((prev) => ({ ...prev, month: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un mes" />
                      </SelectTrigger>
                      <SelectContent>
                        {months.map((month) => (
                          <SelectItem key={month.value} value={month.value}>
                            {month.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="amount">Monto (COP)</Label>
                    <Input
                      id="amount"
                      name="amount"
                      type="number"
                      value={monthlyFormData.amount}
                      onChange={handleMonthlyChange}
                      placeholder="125000000"
                      step="0.01"
                      required
                    />
                  </div>

                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? "Creando..." : "Crear Presupuesto Mensual"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
