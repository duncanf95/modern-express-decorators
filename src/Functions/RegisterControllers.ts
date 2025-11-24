import {Express} from "express";
import {Route} from "../Types/Route";
import {FunctionType} from "../Types/Util";


export function RegisterControllers(controllerTypess: any[], application: Express) {
    for (const controllerType of controllerTypess) {
        const controller = new controllerType()
        const baseRoute = controllerType[Symbol.metadata].baseRoute
        const routes: Route[] = controllerType[Symbol.metadata].routes

        for (const route of routes) {
            if(route.functionType === FunctionType.SYNC) {
                console.log(`${route.path} is syncronous`)
                application[route.method](baseRoute + route.path, (req, res) => {
                    controller[route.function](req, res)
                })
                continue
            }

            console.log(`${route.path} is asyncronous`)

            application[route.method](baseRoute + route.path, async (req, res) => {
                await controller[route.function](req, res)
            })
        }
    }
}