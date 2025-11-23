import {Method} from "./Methods";

export type Route = {
    path: string,
    method: Method,
    handler: string,
}