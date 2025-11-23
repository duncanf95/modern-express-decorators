import {Express} from "express";
import {Route} from "../Types/Route";


export function RegisterControllers(controllerTypess: any[], application: Express) {
    for (const controllerType of controllerTypess) {
        const controller = new controllerType()
        const baseRoute = controllerType[Symbol.metadata].baseRoute
        const routes: Route[] = controllerType[Symbol.metadata].routes

        console.log(routes)
        console.log(controller.someVal)

        for (const route of routes) {
            application[route.method](baseRoute + route.path, (req, res) => {
                controller[route.handler](req, res)
            })
        }
    }
}