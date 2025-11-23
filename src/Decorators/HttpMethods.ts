import {Context} from "node:vm";
import {Route} from "../Types/Route";
import {Method} from "../Types/Methods";

export function Get(path: string) {
    console.log('defining get route')
    return (target: Function, context: Context) => {
        let route: Route = {
            path: path,
            method: Method.GET,
            handler: context.name,
        }

        if (!context.metadata['routes']) {
            context.metadata['routes'] = []
        }

        context.metadata['routes'].push(route)
    }
}

export function Post(path: string) {
    console.log('defining post route')
    return (target: Function, context: Context) => {
        let route: Route = {
            path: path,
            method: Method.POST,
            handler: context.name,
        }

        if (!context.metadata['routes']) {
            context.metadata['routes'] = []
        }

        context.metadata['routes'].push(route)
    }
}