import {Context} from "node:vm";

export function Param(target: any, context: ClassMethodDecoratorContext) {
    const args = target.toString()
    console.log(context)
}