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