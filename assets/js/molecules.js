import { fieldset, form, label, input } from "./atoms.js"

export const formGroup = (text, className = "") => {
    const elm = fieldset(className)
    elm.append(
        form(),
        label(text),
        input()
    )
    return elm
}

import { header, h1 } from "./atoms.js"

export const headerGroup = (text, className = "") => {
    const elm = header(className)
    elm.append(
        h1(text)
    )
    return elm
}

import { ul, li } from "./atoms.js"

export const listGroup = (className = "") => {
    const elm = ul(className)
    elm.append(
        li()
    )
    return elm
}