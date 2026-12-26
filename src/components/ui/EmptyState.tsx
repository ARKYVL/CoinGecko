export const EmptyState = ({message,actionLabel="try again",onAction}:{message:string,actionLabel?:string,onAction?:()=>void}) => {
  return (
    <div>
        {message}
        {onAction && <button type="button" onClick={()=>onAction()}>{actionLabel}</button>}
    </div>
  )
}
