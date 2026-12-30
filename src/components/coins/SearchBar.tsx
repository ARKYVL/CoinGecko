
export const SearchBar = ({value,onChange}:{value:string,onChange:(val:string)=>void}) => {
  return (
    <div>
        <label className="sr-only" htmlFor="searchInput">Search coins</label>
        <input value={value} id="searchInput" type="search" placeholder="search by name or symbol" onChange={(e)=>onChange(e.target.value)}/>
    </div>
  )
}
