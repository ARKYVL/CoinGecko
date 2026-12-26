import React from 'react'
import type { Coin } from '../../types/coin'
import { CoinRow } from './CoinRow'
export const headers:string[]=["Rank","Coin","Price","Change@24h","Market Cap","Volume"]
export const CoinTable = ({coins}:{coins:Coin[]}) => {
  

  return (
    <table>
        <thead>
          <tr>
        {headers.map((c)=><th className='font-bold' scope="col">{c}</th>)}
          </tr>
        </thead>
        <tbody>
            {
                coins.map((coin)=><CoinRow key={coin.id} coin={coin}/>)
            }
        </tbody>
    </table>
  )
}
