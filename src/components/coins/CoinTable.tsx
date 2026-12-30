
import type { Coin, sortType } from '../../types/coin'
import { CoinRow } from './CoinRow'
import { headerConfig } from './constants'

export const CoinTable = ({ coins, sortKey, asc=true, onSort }: { coins: Coin[], sortKey: sortType, asc: boolean, onSort: (sortKey: sortType) => void }) => {


  return (
    <table className='border-4 border-amber-400 flex flex-col justify-center align-middle'>
      <thead>
        <tr>
          {headerConfig.map((c) => <th key={c.label} className='font-bold' scope="col" aria-sort={(sortKey===c.sortKey)?(asc?"ascending":"descending"):"none"}>
            <button type='button'  onClick={()=>onSort(c.sortKey)}>
              {c.label}
              {sortKey===c.sortKey?<span>{asc?"asc":"desc"}</span>:null}
            </button>
          </th>)}
        </tr>
      </thead>
      <tbody>
        {
          coins.map((coin) => <CoinRow key={coin.id} coin={coin} />)
        }
      </tbody>
    </table>
  )
}
