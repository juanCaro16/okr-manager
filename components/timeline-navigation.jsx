"use client"

import React, { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { formatCurrency } from "@/lib/utils"

export function TimelineNavigation({ years, yearlyData }) {
  const [selectedYear, setSelectedYear] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedAreaForIndicators, setSelectedAreaForIndicators] = useState("all")
  const [selectedAreaForOkrs, setSelectedAreaForOkrs] = useState("all")

  const handleYearClick = (year) => {
    setSelectedYear(year)
    setSelectedAreaForIndicators("all") // Reset area selection when opening modal
    setSelectedAreaForOkrs("all") // Reset area selection when opening modal
    setIsModalOpen(true)
  }

  const currentYearData = selectedYear ? yearlyData[selectedYear] : null
  const currentYearBudget = currentYearData ? currentYearData.budgets : null
  const currentYearAreas = currentYearData ? currentYearData.areas : []
  const currentYearManagementObjectives = currentYearData ? currentYearData.managementObjectives : []

  const uniqueAreaNames = React.useMemo(() => {
    const names = new Set(currentYearAreas.map((area) => area.name).filter(Boolean))
    return Array.from(names).sort() // Do not include "all" here
  }, [currentYearAreas])

  const filteredAreasForIndicators =
    selectedAreaForIndicators === "all"
      ? currentYearAreas
      : currentYearAreas.filter((area) => area.name === selectedAreaForIndicators)

  const filteredAreasForOkrs =
    selectedAreaForOkrs === "all"
      ? currentYearAreas
      : currentYearAreas.filter((area) => area.name === selectedAreaForOkrs)

  return (
    <div className="w-full py-8 bg-gray-900 rounded-lg shadow-lg flex flex-col items-center justify-center">
      <h2 className="text-3xl font-bold text-white mb-8">Línea de Tiempo Anual</h2>
      <div className="flex items-center justify-center w-full px-4 overflow-x-auto pb-4">
        {years.map((year, index) => (
          <React.Fragment key={year}>
            <button
              onClick={() => handleYearClick(year)}
              className="flex-shrink-0 w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-lg font-semibold text-gray-800 shadow-md hover:bg-gray-300 transition-colors duration-200 cursor-pointer relative z-10"
            >
              {year}
            </button>
            {index < years.length - 1 && <div className="flex-grow h-1 bg-gray-600 mx-2 -mt-12 z-0"></div>}
          </React.Fragment>
        ))}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[800px] lg:max-w-[900px] max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-center">
              Detalles Estratégicos del Año {selectedYear}
            </DialogTitle>
            <DialogDescription className="text-center">
              Información clave, presupuestos, indicadores y OKRs para este año.
            </DialogDescription>
          </DialogHeader>
          {currentYearData ? (
            <div className="grid gap-6 py-4">
              {/* Objetivos de Gerencia (ahora por año) */}
              <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
                <CardHeader>
                  <CardTitle className="text-xl text-blue-800 dark:text-blue-200">Objetivos de Gerencia</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
                    {currentYearManagementObjectives.map((obj, index) => (
                      <li key={index}>{obj}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Presupuesto */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Presupuesto</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
                    <span className="font-semibold">Anual:</span>
                    <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {formatCurrency(currentYearBudget.annual)}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">Mensual:</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {Object.entries(currentYearBudget.monthly).map(([month, amount]) => (
                        <div
                          key={month}
                          className="flex flex-col items-center p-2 border rounded-md bg-gray-50 dark:bg-gray-800"
                        >
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Mes {month}</span>
                          <span className="text-md font-semibold text-blue-600 dark:text-blue-400">
                            {formatCurrency(amount)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Indicadores por Área */}
              <Card className="bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800">
                <CardHeader>
                  <CardTitle className="text-xl text-yellow-800 dark:text-yellow-200">Indicadores por Área</CardTitle>
                  <CardDescription>Selecciona un área para ver sus indicadores clave.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Select value={selectedAreaForIndicators} onValueChange={setSelectedAreaForIndicators}>
                    <SelectTrigger className="w-full md:w-[240px]">
                      <SelectValue>
                        {selectedAreaForIndicators === "all" ? "Todas las Áreas" : selectedAreaForIndicators}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas las Áreas</SelectItem>
                      {uniqueAreaNames.map((areaName) => (
                        <SelectItem key={areaName} value={areaName}>
                          {areaName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Accordion type="multiple" className="w-full">
                    {filteredAreasForIndicators.length > 0 ? (
                      filteredAreasForIndicators.map((area) => (
                        <AccordionItem
                          key={area.name}
                          value={area.name}
                          className="border rounded-md mb-2 bg-white dark:bg-gray-800"
                        >
                          <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-gray-800 dark:text-gray-100 hover:no-underline">
                            {area.name} - Indicadores
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-3 pt-0">
                            <p className="text-gray-600 dark:text-gray-400 mb-4">{area.description}</p>
                            {area.indicators && area.indicators.length > 0 ? (
                              <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                  <thead>
                                    <tr className="bg-gray-100 dark:bg-gray-700">
                                      <th className="p-2 border-b font-semibold text-gray-700 dark:text-gray-200">
                                        Indicador
                                      </th>
                                      <th className="p-2 border-b font-semibold text-gray-700 dark:text-gray-200">
                                        Valor
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {area.indicators.map((indicator, indIndex) => (
                                      <tr key={indIndex} className="border-b last:border-b-0 dark:border-gray-700">
                                        <td className="p-2 text-gray-800 dark:text-gray-200">{indicator.name}</td>
                                        <td className="p-2 text-gray-600 dark:text-gray-300">
                                          {indicator.unit === "COP"
                                            ? formatCurrency(indicator.value)
                                            : `${indicator.value} ${indicator.unit}`}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            ) : (
                              <p className="text-gray-500">No hay indicadores definidos para esta área.</p>
                            )}
                          </AccordionContent>
                        </AccordionItem>
                      ))
                    ) : (
                      <p className="text-gray-500 text-center py-4">
                        No hay áreas disponibles para el año seleccionado.
                      </p>
                    )}
                  </Accordion>
                </CardContent>
              </Card>

              {/* OKRs por Área */}
              <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                <CardHeader>
                  <CardTitle className="text-xl text-green-800 dark:text-green-200">OKRs por Área</CardTitle>
                  <CardDescription>Selecciona un área para ver sus Objetivos y Resultados Clave.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Select value={selectedAreaForOkrs} onValueChange={setSelectedAreaForOkrs}>
                    <SelectTrigger className="w-full md:w-[240px]">
                      <SelectValue>
                        {selectedAreaForOkrs === "all" ? "Todas las Áreas" : selectedAreaForOkrs}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas las Áreas</SelectItem>
                      {uniqueAreaNames.map((areaName) => (
                        <SelectItem key={areaName} value={areaName}>
                          {areaName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Accordion type="multiple" className="w-full">
                    {filteredAreasForOkrs.length > 0 ? (
                      filteredAreasForOkrs.map((area) => (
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
                                    <CardContent>
                                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                                        Resultados Clave (KRs):
                                      </h4>
                                      <ul className="list-disc pl-5 space-y-1 text-gray-600 dark:text-gray-300">
                                        {okr.krs.map((kr, krIndex) => (
                                          <li key={krIndex}>{kr}</li>
                                        ))}
                                      </ul>
                                    </CardContent>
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
                      <p className="text-gray-500 text-center py-4">
                        No hay áreas disponibles para el año seleccionado.
                      </p>
                    )}
                  </Accordion>
                </CardContent>
              </Card>
            </div>
          ) : (
            <p className="text-center text-gray-500">No hay datos estratégicos disponibles para este año.</p>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
