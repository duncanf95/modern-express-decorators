import {Context} from "node:vm";
import {Route} from "../Types/Route";
import {Method} from "../Types/Methods";
import {FunctionType} from "../Types/Util";

export function Get(path: string) {
    return createPath(path, Method.GET)
}

export function Post(path: string) {
    return createPath(path, Method.POST)
}

export function Put(path: string) {
    return createPath(path, Method.PUT)
}

export function Delete(path: string) {
    return createPath(path, Method.DELETE)
}

function createPath(path: string, method: Method) {
    return (target: Function, context: Context) => {
        let functionType = FunctionType.SYNC

        if (target.constructor.name === 'AsyncFunction') {
            functionType = FunctionType.ASYNC
        }

        let route: Route = {
            path: path,
            method: method,
            function: context.name,
            functionType
        }

        if (!context.metadata['routes']) {
            context.metadata['routes'] = []
        }

        context.metadata['routes'].push(route)
    }
}