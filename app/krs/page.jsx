import { KeyResultsList } from "@/components/key-results-list"
import { mockOrganizationalData } from "@/lib/mock-data"

export default function KrsPage() {
  return (
    <div className="w-full max-w-7xl space-y-10 mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-50">Resultados Clave (KRs)</h1>
      <KeyResultsList organizationalData={mockOrganizationalData} />
    </div>
  )
}
