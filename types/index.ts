export interface ProjectData {
  responsable: string
  imperativoEstrategico: string
  tipo: string // Corresponds to the "AÑOS" column in the CSV
  years: { [year: string]: string | number }
}
