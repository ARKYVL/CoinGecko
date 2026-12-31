import { Link, useParams } from "react-router-dom"
import { useCoinChart } from "../hooks/useCoinChart"
import { useState } from "react"
import type { ChartRange } from "../types/coin"
import { Skeleton } from "../components/ui/Skeleton"
import { ErrorState } from "../components/ui/ErrorState"
import { getErrorMessage } from "../utils/errors"
import { useCoins } from "../hooks/useCoins"
import { fetchSize } from "../components/coins/constants"

export const CoinDetail = () => {
  const id=useParams().id
  const [range,setRange]=useState<ChartRange>("7");
  const {data,isLoading,isError,error,refetch}=useCoinChart(range,id);

  const useCoinsObj=useCoins({perPage:fetchSize})
  
  if(isLoading) return <Skeleton width="w-10" height="h-10"/>;

  if(isError) return <ErrorState message={getErrorMessage(error)} onRetry={()=>refetch()} />
  if(!data) return null
  return (
    <div>
      {useCoinsObj.data && <div></div>}
      <Link to="/">Back</Link>
    </div>
  )
}

