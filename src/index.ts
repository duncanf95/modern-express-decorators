declare global {
    interface SymbolConstructor {
        readonly metadata: unique symbol;
    }
}
// @ts-ignore
Symbol.metadata ??= Symbol.for("Symbol.metadata");


export { Controller } from "./Decorators/Controller";
export { Get, Post, Put, Delete } from "./Decorators/HttpMethods"
export { RegisterControllers } from "./Functions/RegisterControllers"
export { Param } from "./Decorators/Data"