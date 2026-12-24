import { formatCurrency,formatPercent,formatCompact } from '../../utils/format'
import type { Coin } from '../../types/coin'

// function colorRow(){

// }
export const CoinRow = ({coin}:{coin:Coin}) => {
  
    return (
    <tr>
        <td>{coin.market_cap_rank}</td>
        <td>{coin.name} <img src={coin.image}/> {coin.symbol}</td>
        <td>{formatCurrency(coin.current_price)}</td>
        <td>{formatPercent(coin.price_change_percentage_24h)}</td>
        <td>{formatCompact(coin.market_cap)}</td>
        <td>{formatCompact(coin.total_volume)}</td>
    </tr>
  )
}
