import { form, label, input } from "./atoms.js"

export const formGroup = (className = "") => {
    const elm = form(className)
    elm.append(
        label(),
        input()
    )
    return elm
}

import { header, h1 } from "./atoms.js"

export const headerGroup = (className = "") => {
    const elm = header(className)
    elm.append(
        h1()
    )
    return elm
}

