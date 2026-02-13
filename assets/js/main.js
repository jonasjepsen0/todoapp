import { headerGroup } from "./molecules.js"

document.body.append(
    headerGroup("My Tasks", "headerclass")
)

import { button } from "./atoms.js"

document.body.append(
    button("Add new task", "submitclass")
)

import { input } from "./atoms.js"

document.body.append(
    input("text", "newtask", "task name", "inputclass")
)

import { formListOrganism } from "./organisms.js"

document.body.append(formListOrganism())