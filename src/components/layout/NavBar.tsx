import { Link } from "react-router-dom"

export const NavBar = () => {
  return (
    <header>
        <nav aria-label="Main">
            <Link to="/">CoinDeck</Link>
        </nav>
    </header>
  )
}
