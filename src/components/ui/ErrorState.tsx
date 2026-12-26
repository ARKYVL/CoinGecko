
export const ErrorState = ({message,onRetry,actionLabel,onAction}:{message:string,onRetry?:()=>void,actionLabel?:string,onAction?:()=>void}) => {
  return (
    <div>
        <div role="alert">{message}</div>
        {
            onRetry && <button type="button" onClick={onRetry}>Retry</button>
        }
        {
            onAction && <button id={actionLabel} type="button" onClick={onAction}>Action</button>
        }
    </div>
  )
}
