export const header = (className = "") => {
    const elm = document.createElement("header")
    elm.className = className
    return elm
}

export const h1 = (text, className = "") => {
    const elm = document.createElement("h1")
    elm.className = className
    elm.innerText = text
    return elm
}

export const button = (text = "", className = "") => {
    const elm = document.createElement("button")
    elm.className = className
    elm.innerText = text
    return elm
}

export const section = (className = "") => {
    const elm = document.createElement("section")
    elm.className = className
    return elm
}

export const div = (className = "") => {
    const elm = document.createElement("div")
    elm.className = className
    return elm
}

export const label = (text = "", className = "") => {
    const elm = document.createElement("label")
    elm.className = className
    elm.innerText = text
    return elm
}

export const input = (type, name, placeholder, className = "") => {
    const elm = document.createElement("input")
    elm.className = className
    elm.type = type
    elm.placeholder = placeholder
    elm.name = name
    return elm
}

export const form = (className = "") => {
    const elm = document.createElement("form")
    elm.className = className
    return elm
}

export const ul = (className = "") => {
    const elm = document.createElement("ul")
    elm.className = className
    return elm
}

export const li = (className = "") => {
    const elm = document.createElement("li")
    elm.className = className
    return elm
}

export const p = (className = "") => {
    const elm = document.createElement("p")
    elm.className = className
    return elm
}

export const fieldset = (className = "") => {
    const elm = document.createElement("fieldset")
    elm.className = className
    return elm
}