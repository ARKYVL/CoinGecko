
import { headerConfig } from "./constants"
export const CoinTableSkeleton = ({rows=10}:{rows?:number}) => {
  return (
    <table aria-busy="true">
        <thead>
            <tr>
               {headerConfig.map((c)=><th key={c.label} className='font-bold' scope="col">{c.label}</th>)}
              </tr>
        </thead>
        <tbody>
            {
                Array.from({length:rows},(_, rowIndex)=>(
                    <tr key={rowIndex}>
                        {
                            headerConfig.map((header)=><td key={header.label}><div  className="h-4 w-full animate-pulse rounded bg-gray-200"/></td>)
                        }
                    </tr>
                ))
            }
        </tbody>
    </table>
  )
}