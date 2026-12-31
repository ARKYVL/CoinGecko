import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import type { ChartPoint, ChartRange } from "../../types/coin"
import { formatAxisTime, formatTooltip } from "../../utils/chartFormat"
import { formatCurrency } from "../../utils/format"


export const PriceChart = ({points,range}:{points:ChartPoint[],range:ChartRange}) => {
  if (points.length==0) return null;
    return (
    <div className="w-full h-60">
        <ResponsiveContainer width={"100%"} height={"100%"}>
            <LineChart data={points}>
                <Tooltip 
                formatter={(value)=>{return (typeof value==="number")?formatCurrency(value):"not a number"}} 
                labelFormatter={(label)=>{return (typeof label==="number")?formatTooltip(label):"not a number"}}
                />
                <Line dataKey="price" type="monotone" dot={false}/>
                <XAxis dataKey="time" tickFormatter={(tick)=>formatAxisTime(tick,range)}/>
                <YAxis domain={["dataMin","dataMax"]} tickFormatter={formatCurrency}/>           
            </LineChart>
        </ResponsiveContainer>
    </div>
  )
}
