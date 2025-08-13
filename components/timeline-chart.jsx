"use client"

import React, { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

export function TimelineChart({ projects, years }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterImperative, setFilterImperative] = useState("all")
  const [filterResponsible, setFilterResponsible] = useState("all")
  const [filterType, setFilterType] = useState("all")

  const uniqueImperatives = useMemo(() => {
    const imperatives = new Set(projects.map((p) => p.imperativoEstrategico).filter(Boolean))
    return ["all", ...Array.from(imperatives).sort()]
  }, [projects])

  const uniqueResponsibles = useMemo(() => {
    const responsibles = new Set(projects.map((p) => p.responsable).filter(Boolean))
    return ["all", ...Array.from(responsibles).sort()]
  }, [projects])

  const uniqueTypes = useMemo(() => {
    const types = new Set(projects.map((p) => p.tipo).filter(Boolean))
    return ["all", ...Array.from(types).sort()]
  }, [projects])

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.responsable.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.imperativoEstrategico.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        Object.keys(project.years).some((year) =>
          project.years[year].toString().toLowerCase().includes(searchTerm.toLowerCase()),
        )

      const matchesImperative = filterImperative === "all" || project.imperativoEstrategico === filterImperative
      const matchesResponsible = filterResponsible === "all" || project.responsable === filterResponsible
      const matchesType = filterType === "all" || project.tipo === filterType

      return matchesSearch && matchesImperative && matchesResponsible && matchesType
    })
  }, [projects, searchTerm, filterImperative, filterResponsible, filterType])

  const getYearProgressClass = (value) => {
    if (typeof value === "string" && value.includes("%")) {
      const percentage = Number.parseInt(value.replace("%", ""))
      if (percentage === 0) return "bg-gray-200 text-gray-600"
      if (percentage > 0 && percentage < 100) return "bg-yellow-400 text-yellow-900"
      if (percentage === 100) return "bg-green-500 text-green-50"
    } else if (typeof value === "number" && value > 0) {
      return "bg-blue-500 text-blue-50" // For numeric values indicating presence
    }
    return "bg-gray-100 text-gray-400" // No activity or 0
  }

  const getYearProgressText = (value) => {
    if (typeof value === "string" && value.includes("%")) {
      return value
    } else if (typeof value === "number" && value > 0) {
      return value.toString()
    }
    return "-"
  }

  return (
    <Card className="w-full max-w-full overflow-hidden">
      <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <CardTitle className="text-2xl font-bold">Línea de Tiempo de Proyectos y Iniciativas</CardTitle>
        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <Input
            placeholder="Buscar proyecto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
          <Select value={filterImperative} onValueChange={setFilterImperative}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filtrar por Imperativo" />
            </SelectTrigger>
            <SelectContent>
              {uniqueImperatives.map((imp) => (
                <SelectItem key={imp} value={imp}>
                  {imp === "all" ? "Todos los Imperativos" : imp}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterResponsible} onValueChange={setFilterResponsible}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filtrar por Responsable" />
            </SelectTrigger>
            <SelectContent>
              {uniqueResponsibles.map((resp) => (
                <SelectItem key={resp} value={resp}>
                  {resp === "all" ? "Todos los Responsables" : resp}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filtrar por Tipo" />
            </SelectTrigger>
            <SelectContent>
              {uniqueTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type === "all" ? "Todos los Tipos" : type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <div className="min-w-[1400px] grid grid-cols-[200px_150px_150px_100px_repeat(10,_minmax(80px,_1fr))] text-sm">
            {/* Header Row */}
            <div className="sticky left-0 z-10 bg-gray-50 dark:bg-gray-900 p-3 font-semibold border-b border-r">
              Proyecto/Iniciativa
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 p-3 font-semibold border-b border-r">Responsable</div>
            <div className="bg-gray-50 dark:bg-gray-900 p-3 font-semibold border-b border-r">
              Imperativo Estratégico
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 p-3 font-semibold border-b border-r">Tipo</div>
            {years.map((year) => (
              <div key={year} className="bg-gray-50 dark:bg-gray-900 p-3 font-semibold border-b border-r text-center">
                {year}
              </div>
            ))}

            {/* Data Rows */}
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <React.Fragment key={index}>
                  <div className="sticky left-0 z-10 bg-white dark:bg-gray-950 p-3 border-b border-r truncate">
                    {project.imperativoEstrategico} - {project.tipo}
                  </div>
                  <div className="p-3 border-b border-r truncate">{project.responsable}</div>
                  <div className="p-3 border-b border-r truncate">{project.imperativoEstrategico}</div>
                  <div className="p-3 border-b border-r truncate">{project.tipo}</div>
                  {years.map((year) => (
                    <div
                      key={`${project.responsable}-${project.tipo}-${year}`}
                      className="p-1 border-b border-r flex items-center justify-center" // Cell container
                    >
                      <div
                        className={cn(
                          "w-full h-full flex items-center justify-center text-xs font-medium rounded-sm", // Inner bar
                          getYearProgressClass(project.years[year] || 0),
                        )}
                      >
                        {getYearProgressText(project.years[year] || 0)}
                      </div>
                    </div>
                  ))}
                </React.Fragment>
              ))
            ) : (
              <div className="col-span-full p-6 text-center text-gray-500">
                No se encontraron proyectos que coincidan con los filtros.
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
