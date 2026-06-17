import { useMemo } from "react"
import type { Activity } from "../types"
import CalorieDisplay from "./CalorieDisplay"

type CalorieTrackerProps = {
    activities: Activity[]
}

export default function CalorieTracker({activities} : CalorieTrackerProps) {

    const caloriesConsumed = useMemo(() => activities.reduce((acum, item) => item.category === 1 ? acum + item.calories : acum , 0 ),[activities] ) 
    const caloriesBurned = useMemo(() => activities.reduce((acum, item) => item.category === 2 ? acum + item.calories : acum , 0 ),[activities] ) 
    const calories = useMemo(() => caloriesConsumed - caloriesBurned, [activities])

  return (
    <>
        <h2 className="text-4xl font-black text-white text-center">Resumen de Calorias</h2>
        <div className="flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10">
           <CalorieDisplay calories={caloriesConsumed}
                           text = 'Consumidas'/>
           <CalorieDisplay calories={caloriesBurned}
                           text = 'Ejercicio'/>
           <CalorieDisplay calories={calories}
                           text = 'Diferencia'/>
        </div>
    </>
  )
}
