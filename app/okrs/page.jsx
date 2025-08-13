import { OkrStructure } from "@/components/okr-structure"
import { mockOrganizationalData } from "@/lib/mock-data"

export default function OkrsPage() {
  return (
    <div className="w-full max-w-7xl space-y-10 mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-50">Objetivos Clave (OKRs)</h1>
      <OkrStructure organizationalData={mockOrganizationalData} />
    </div>
  )
}
