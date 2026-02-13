import { listGroup } from "./molecules.js"
import { formGroup } from "./molecules.js"

export const formListOrganism = (className = "") => {
    const list = listGroup(className)
    const item = list.firstElementChild

    const button = document.getElementsByClassName("submitclass")[0]
    const input = document.getElementsByClassName("inputclass")[0]

    button.addEventListener("click", () => {
        const labelText = input.value
        item.append(formGroup(labelText))
    })

    return list
}
