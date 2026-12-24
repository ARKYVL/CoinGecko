import React from 'react'
import type { Coin } from '../../types/coin'
import { CoinRow } from './CoinRow'

export const CoinTable = ({coins}:{coins:Coin[]}) => {

  return (
    <table>
        <thead>
        <tr><th scope="col">Rank</th></tr>
        <tr><th scope="col">Coin</th></tr>
        <tr><th scope="col">Price</th></tr>
        <tr><th scope="col">Change@24h</th></tr>
        <tr><th scope="col">Market Cap</th></tr>
        <tr><th scope="col">Volume</th></tr>
        </thead>
        <tbody>
            {
                coins.map((coin)=><CoinRow key={coin.id} coin={coin}/>)
            }
        </tbody>
    </table>
  )
}
