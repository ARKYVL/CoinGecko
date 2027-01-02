import { Link, useParams } from "react-router-dom"
import { useCoinChart } from "../hooks/useCoinChart"
import { useState } from "react"
import type { ChartRange } from "../types/coin"
import { Skeleton } from "../components/ui/Skeleton"
import { ErrorState } from "../components/ui/ErrorState"
import { getErrorMessage } from "../utils/errors"
import { useCoins } from "../hooks/useCoins"
import { fetchSize } from "../components/coins/constants"
import { EmptyState } from "../components/ui/EmptyState"
import { RangeTabs } from "../components/coins/RangeTabs"
import { PriceChart } from "../components/charts/PriceChart"
import { formatCurrency } from "../utils/format"

export const CoinDetail = () => {
  const id = useParams().id
  const [range, setRange] = useState<ChartRange>("7");
  const coinChartObj = useCoinChart(range, id);

  const { data, isLoading, isError, error, refetch } = useCoins({ perPage: fetchSize })

  if (isLoading) return <Skeleton width="w-10" height="h-10" />;

  if (isError) return <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} />
  if (!data) return null
  const foundCoin = data.find((coin) => { return id === coin.id })
  return (!foundCoin) ? <EmptyState message="coin not found" /> : (
    <div className="">
      <Link to="/">back</Link>
      <div>{foundCoin.name}</div>
      <div>{formatCurrency(foundCoin.current_price)}</div>
      <RangeTabs range={range} onChange={setRange} />
      {coinChartObj.isLoading && <Skeleton width="w-100" height="h-60" />}
      {coinChartObj.isError && <ErrorState message={getErrorMessage(coinChartObj.error)} onRetry={()=>coinChartObj.refetch()} />}
      {(coinChartObj.data && !coinChartObj.error) && <div>
        {coinChartObj.isPlaceholderData && <div>Updating...</div>}
        <PriceChart points={coinChartObj.data} range={range} />
      </div>
      }
    </div>
  )

}

