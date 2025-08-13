"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Building2, Plus, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Swal from "sweetalert2"

interface Area {
  id: number
  name: string
  description: string
}

export default function AreasPage() {
  const [areas, setAreas] = useState<Area[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  })

  const fetchAreas = async () => {
    try {
      const response = await fetch("http://localhost:10101/area/listar")
      if (response.ok) {
        const data = await response.json()
        setAreas(data)
      }
    } catch (error) {
      console.error("Error fetching areas:", error)
    }
  }

  useEffect(() => {
    fetchAreas()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("http://localhost:10101/area/crear", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        await Swal.fire({
          title: "¡Área creada!",
          text: "El área se ha creado correctamente",
          icon: "success",
          confirmButtonColor: "#8b5cf6",
        })

        setFormData({ name: "", description: "" })
        setShowCreateForm(false)
        fetchAreas()
      } else {
        throw new Error("Error al crear el área")
      }
    } catch (error) {
      await Swal.fire({
        title: "Error",
        text: "No se pudo crear el área",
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
            <h1 className="text-3xl font-bold text-white">Gestión de Áreas</h1>
            <p className="text-purple-100">Crear y administrar áreas organizacionales</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Formulario de creación */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                {showCreateForm ? "Crear Nueva Área" : "Acciones"}
              </CardTitle>
              <CardDescription>
                {showCreateForm
                  ? "Completa los datos para crear una nueva área"
                  : "Gestiona las áreas organizacionales"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!showCreateForm ? (
                <Button onClick={() => setShowCreateForm(true)} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Crear Nueva Área
                </Button>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre del área</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ej: Tecnología, Marketing, Ventas"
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
                      placeholder="Describe el propósito y alcance del área"
                      rows={3}
                      required
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button type="submit" disabled={isLoading} className="flex-1">
                      {isLoading ? "Creando..." : "Crear Área"}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setShowCreateForm(false)}>
                      Cancelar
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Lista de áreas */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Áreas Existentes
              </CardTitle>
              <CardDescription>Lista de todas las áreas organizacionales</CardDescription>
            </CardHeader>
            <CardContent>
              {areas.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">No hay áreas creadas aún</p>
              ) : (
                <div className="space-y-3">
                  {areas.map((area) => (
                    <div key={area.id} className="p-3 border rounded-lg">
                      <h4 className="font-semibold">{area.name}</h4>
                      <p className="text-sm text-muted-foreground">{area.description}</p>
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
