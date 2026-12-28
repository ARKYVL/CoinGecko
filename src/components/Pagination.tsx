
export const Pagination = ({page,totalPages,onPageChange}:{page:number,totalPages:number,onPageChange:(num:number)=>void}) => {

  if (totalPages<=1) return null

  return (
  
    <nav aria-label="Pagination">
      <button type="button" onClick={()=>{onPageChange(page-1)}} disabled={page<=1}>Prev</button>
      Page {page} of {totalPages}
      <button type="button" onClick={()=>onPageChange(page+1)} disabled={page>=totalPages}>Next</button>
    </nav>
  )
}
