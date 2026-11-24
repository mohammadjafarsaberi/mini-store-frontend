import tasksData from "@/app/dashboard/data.json"

import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { DataTable } from "@/components/data-table"
import { SectionCards } from "@/components/section-cards"

export default function Dashboard() {
  return (
    <div className="flex flex-1 flex-col gap-4 pt-4 md:gap-6 md:pt-6">
     <SectionCards />
      <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 lg:px-6">
        <ChartAreaInteractive />
        <DataTable data={tasksData} />
      </div>
    </div>
  )
}
