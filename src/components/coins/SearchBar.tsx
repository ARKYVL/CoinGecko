
export const SearchBar = ({value,onChange}:{value:string,onChange:()=>void}) => {
  return (
    <div>
        <input type="search" placeholder="search by name or symbol"/>
    </div>
  )
}
