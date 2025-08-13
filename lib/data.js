const CSV_URL =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/25-%20RUTAMEGA%20%28PROYECTOS%20E%20INICIATIVAS%292025.xlsx%20-%20MEGA%20OPERACIONES-GxrdTUmeJ5ei5Axgh1l7E7fGl2yyfH.csv"

export async function getProjectsData() {
  try {
    const response = await fetch(CSV_URL)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const csvText = await response.text()

    const lines = csvText.split("\n").filter((line) => line.trim() !== "")
    if (lines.length < 2) {
      return [] // No data or only header
    }

    const headers = lines[0].split(",").map((h) => h.trim())
    const dataRows = lines.slice(1)

    let responsableIndex = -1
    let imperativosIndex = -1
    let anosIndex = -1

    headers.forEach((header, index) => {
      if (header === "") {
        if (responsableIndex === -1) {
          responsableIndex = index
        }
      } else if (header === "IMPERATIVOS ESTRATEGICOS") {
        imperativosIndex = index
      } else if (header === "AÑOS") {
        anosIndex = index
      }
    })

    const projects = dataRows.map((row) => {
      const values = row.split(",").map((v) => v.trim())
      const project = {
        responsable: "",
        imperativoEstrategico: "",
        tipo: "",
        years: {},
      }

      if (responsableIndex !== -1 && values[responsableIndex] !== undefined) {
        project.responsable = values[responsableIndex]
      }
      if (imperativosIndex !== -1 && values[imperativosIndex] !== undefined) {
        project.imperativoEstrategico = values[imperativosIndex]
      }
      if (anosIndex !== -1 && values[anosIndex] !== undefined) {
        project.tipo = values[anosIndex]
      }

      headers.forEach((header, index) => {
        if (!isNaN(Number.parseInt(header)) && Number.parseInt(header).toString() === header) {
          const value = values[index] || ""
          project.years[header] = value.includes("%") ? value : Number.parseFloat(value)
        }
      })
      return project
    })

    return projects
  } catch (error) {
    console.error("Error fetching or parsing CSV:", error)
    return []
  }
}

export function getTimelineYears() {
  const currentYear = new Date().getFullYear()
  const years = []
  for (let i = 0; i < 10; i++) {
    years.push((currentYear + i).toString())
  }
  return years
}
