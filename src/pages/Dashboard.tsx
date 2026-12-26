import { CoinTable } from "../components/coins/CoinTable";
import { CoinTableSkeleton } from "../components/coins/CoinTableSkeleton";
import { ErrorState } from "../components/ui/ErrorState";
import { useCoins } from "../hooks/useCoins"
import { getErrorMessage } from "../utils/errors";


export const Dashboard = () => {
    const {data,isLoading,isError,error,refetch}=useCoins();
    if(isLoading) return <div><CoinTableSkeleton/></div>
    if(isError) return 
    (

        <ErrorState message={getErrorMessage(error)} onRetry={()=>refetch()}/>

    )
    if(!data) return null
  
    return(
    <div>
        Market 
        <CoinTable coins={data}/>
    </div>
  )
}

