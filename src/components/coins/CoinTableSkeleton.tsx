import { headers } from "./CoinTable"
export const CoinTableSkeleton = ({rows=10}:{rows?:number}) => {
  return (
    <table aria-busy="true">
        <thead>
            <tr>
               {headers.map((c)=><th key={c} className='font-bold' scope="col">{c}</th>)}
              </tr>
        </thead>
        <tbody>
            {
                Array.from({length:rows},(_, rowIndex)=>(
                    <tr key={rowIndex}>
                        {
                            headers.map((header)=><td key={header}><div  className="h-4 w-full animate-pulse rounded bg-gray-200"/></td>)
                        }
                    </tr>
                ))
            }
        </tbody>
    </table>
  )
}