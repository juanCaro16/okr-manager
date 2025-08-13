"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, ArrowLeft, List } from "lucide-react"
import Link from "next/link"
import Swal from "sweetalert2"

interface Objective {
  id: number
  title: string
  description: string
  // Agregar más campos según tu API
}

export default function ObjectivesPage() {
  const [objectives, setObjectives] = useState<Objective[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    // Agregar más campos según tu API
  })

  const fetchObjectives = async () => {
    try {
      const response = await fetch("http://localhost:10101/objetive/listar-okrs")
      if (response.ok) {
        const data = await response.json()
        setObjectives(data)
      }
    } catch (error) {
      console.error("Error fetching objectives:", error)
    }
  }

  useEffect(() => {
    fetchObjectives()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("http://localhost:10101/objetive/crear-okrs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        await Swal.fire({
          title: "¡OKR creado!",
          text: "El objetivo se ha creado correctamente",
          icon: "success",
          confirmButtonColor: "#8b5cf6",
        })

        setFormData({ title: "", description: "" })
        setShowCreateForm(false)
        fetchObjectives()
      } else {
        throw new Error("Error al crear el objetivo")
      }
    } catch (error) {
      await Swal.fire({
        title: "Error",
        text: "No se pudo crear el objetivo",
        icon: "error",
        confirmButtonColor: "#8b5cf6",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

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
            <h1 className="text-3xl font-bold text-white">Gestión de OKRs</h1>
            <p className="text-purple-100">Crear y administrar objetivos y resultados clave</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Formulario de creación */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                {showCreateForm ? "Crear Nuevo OKR" : "Acciones"}
              </CardTitle>
              <CardDescription>
                {showCreateForm
                  ? "Completa los datos para crear un nuevo objetivo"
                  : "Gestiona los objetivos y resultados clave"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!showCreateForm ? (
                <Button onClick={() => setShowCreateForm(true)} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Crear Nuevo OKR
                </Button>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título del objetivo</Label>
                    <Input
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Ej: Mejorar la satisfacción del cliente"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Descripción</Label>
                    <Textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Describe el objetivo y sus resultados clave esperados"
                      rows={4}
                      required
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button type="submit" disabled={isLoading} className="flex-1">
                      {isLoading ? "Creando..." : "Crear OKR"}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setShowCreateForm(false)}>
                      Cancelar
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Lista de objetivos */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <List className="h-5 w-5" />
                OKRs Existentes
              </CardTitle>
              <CardDescription>Lista de todos los objetivos y resultados clave</CardDescription>
            </CardHeader>
            <CardContent>
              {objectives.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">No hay OKRs creados aún</p>
              ) : (
                <div className="space-y-3">
                  {objectives.map((objective) => (
                    <div key={objective.id} className="p-3 border rounded-lg">
                      <h4 className="font-semibold">{objective.title}</h4>
                      <p className="text-sm text-muted-foreground">{objective.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
