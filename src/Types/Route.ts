import {Method} from "./Methods";
import {FunctionType} from "./Util";

export type Route = {
    path: string,
    method: Method,
    function: string,
    functionType: FunctionType,

}