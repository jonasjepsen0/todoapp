import { div, label, input } from "./atoms.js"

export const formField = (className = "") => {
    const elm = div(className)
    elm.append(
        label(),
        input()
    )
    return elm
}