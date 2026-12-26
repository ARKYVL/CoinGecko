import { ApiError, toErrorMessage } from "../api/client";

export function getErrorMessage(error:unknown){
    if(error instanceof Error){
        if(error instanceof ApiError)
        return toErrorMessage(error.status)
        else  return "couldnt reach the server,check connection and try afain"
    }
    return "Something went wrong"    
}