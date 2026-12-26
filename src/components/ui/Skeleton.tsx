
export const Skeleton = ({width="w-100",height="h-50"}:{width:string,height:string}) => {
  return (
    <div className={`bg-gray-400 transition-all justify-center ${width} ${height} animate-pulse aria-hidden rounded-2xl`}></div>
  )
}

