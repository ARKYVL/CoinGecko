import { ApiError, toErrorMessage } from "../api/client";

export function getErrorMessage(error:unknown){
    if(error instanceof Error){
        if(error instanceof ApiError)
        return toErrorMessage(error.status)
        else  return "couldnt reach the server,check connection and try afain"
    }
    return "Something went wrong"    
}

export function shouldRetry(failureCount:number,error:unknown):boolean{
    if(error instanceof ApiError && error.status<500 && error.status>=400) return false
    return failureCount<1
}