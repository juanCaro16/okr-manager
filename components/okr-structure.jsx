"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function OkrStructure({ organizationalData }) {
  const [selectedArea, setSelectedArea] = useState("all")
  // Initialize with a default year, e.g., the current year or the first available year in mock data
  const defaultYear = Object.keys(organizationalData.yearlyData)[0] || new Date().getFullYear().toString()
  const [selectedYear, setSelectedYear] = useState(defaultYear)

  // Get the areas for the currently selected year
  const currentYearAreas = useMemo(() => {
    return organizationalData.yearlyData[selectedYear]?.areas || []
  }, [organizationalData.yearlyData, selectedYear])

  const filteredAreas = useMemo(() => {
    return selectedArea === "all" ? currentYearAreas : currentYearAreas.filter((area) => area.name === selectedArea)
  }, [selectedArea, currentYearAreas])

  // Get unique area names for the area filter based on the current year's data
  const uniqueAreaNamesForFilter = useMemo(() => {
    const names = new Set(currentYearAreas.map((area) => area.name).filter(Boolean))
    return Array.from(names).sort()
  }, [currentYearAreas])

  // Get all available years for the year selection dropdown
  const availableYears = useMemo(() => {
    return Object.keys(organizationalData.yearlyData).sort()
  }, [organizationalData.yearlyData])

  return (
    <div className="w-full space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Objetivos Clave (OKRs) por Año y Área</CardTitle>
          <CardDescription>Explora los Objetivos Clave por Área para cada año.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Year Selection */}
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <span className="font-semibold text-gray-700 dark:text-gray-300">Seleccionar Año:</span>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue>{selectedYear}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {availableYears.map((year) => (
                  <SelectItem key={year} value={year}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Area Selection for OKRs */}
          <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
            <CardHeader>
              <CardTitle className="text-xl text-green-800 dark:text-green-200">OKRs por Área</CardTitle>
              <CardDescription>Selecciona un área para ver sus Objetivos Clave.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select value={selectedArea} onValueChange={setSelectedArea}>
                <SelectTrigger className="w-full md:w-[240px]">
                  <SelectValue>{selectedArea === "all" ? "Todas las Áreas" : selectedArea}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las Áreas</SelectItem>
                  {uniqueAreaNamesForFilter.map((areaName) => (
                    <SelectItem key={areaName} value={areaName}>
                      {areaName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Accordion type="multiple" className="w-full">
                {filteredAreas.length > 0 ? (
                  filteredAreas.map((area) => (
                    <AccordionItem
                      key={area.name}
                      value={area.name}
                      className="border rounded-md mb-2 bg-white dark:bg-gray-800"
                    >
                      <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-gray-800 dark:text-gray-100 hover:no-underline">
                        {area.name} - OKRs
                      </AccordionTrigger>
                      <AccordionContent className="px-4 pb-3 pt-0">
                        <p className="text-gray-600 dark:text-gray-400 mb-4">{area.description}</p>
                        {area.okrs && area.okrs.length > 0 ? (
                          <div className="space-y-4">
                            {area.okrs.map((okr, okrIndex) => (
                              <Card
                                key={okrIndex}
                                className="bg-gray-100 dark:bg-gray-700 border-l-4 border-blue-500 dark:border-blue-400"
                              >
                                <CardHeader className="pb-2">
                                  <CardTitle className="text-md font-semibold text-blue-700 dark:text-blue-300">
                                    Objetivo: {okr.objective}
                                  </CardTitle>
                                </CardHeader>
                                {/* KRs are intentionally not displayed here as per user request */}
                              </Card>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500">No hay OKRs definidos para esta área.</p>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">No hay áreas disponibles para el año seleccionado.</p>
                )}
              </Accordion>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  )
}
