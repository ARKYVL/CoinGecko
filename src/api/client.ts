const BASE_URL:string="https://api.coingecko.com/api/v3/";
type Params= Record<string,string|number|boolean>;
const ERROR_CODE: Record<number,string>={
        400:"invalid req",
        401:"authentication failed",
        403:"you dont have access",
        404:"data not found",
        429:"too many requests",
        500:"server problem"
}

export function buildURL (path : string,params:Params={}){
    const url=new URL(path.replace(/^\/+/,""),BASE_URL);
    Object.entries(params).forEach(([Key,value])=>{
        url.searchParams.set(Key,String(value));
    })
    return url.toString();
}

export async function request<T>(path : string,params:Params={}):Promise<T> {
    const url=buildURL(path,params);
    const res=await fetch(url)
    if(!res.ok){
        throw new ApiError(res.status,toErrorMessage(res.status))
    }
    return res.json();
}


export class ApiError extends Error{
    name:string="ApiError";
    status:number;
    constructor(status:number,message:string){
        super(message);
        this.status=status;
    }
    get isRateLimited ():boolean {
        if(this.status===429) return true
        else return false
    }
}


export function toErrorMessage(status:number):string{
    if (status>=500) return "server error"
    return ERROR_CODE[status]??"something went wrong";
}