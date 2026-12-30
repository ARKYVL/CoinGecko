import { formatCurrency,formatPercent,formatCompact } from '../../utils/format'
import type { Coin } from '../../types/coin'
import { Link } from 'react-router-dom'

// function colorRow(){

// }
export const CoinRow = ({coin}:{coin:Coin}) => {
  
    return (
    <tr className='flex justify-evenly'>
        <td>{coin.market_cap_rank}</td>
        <td className='flex justify-between'><Link to={`/coin/${coin.id}`}>{coin.name}</Link> <img className='w-10 h-10' src={coin.image}/> {coin.symbol}</td>
        <td>{formatCurrency(coin.current_price)}</td>
        <td>{formatPercent(coin.price_change_percentage_24h)}</td>
        <td>{formatCompact(coin.market_cap)}</td>
        <td>{formatCompact(coin.total_volume)}</td>
    </tr>
  )
}
