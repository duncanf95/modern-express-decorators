import {Context} from "node:vm";

export function Controller(baseRoute: string) {
    console.log('defining controller')

    return (_:any, context: Context) => {
        console.log('defining controller metadata')
        context.metadata['baseRoute'] = baseRoute
        console.log(context.metadata)
    }
}