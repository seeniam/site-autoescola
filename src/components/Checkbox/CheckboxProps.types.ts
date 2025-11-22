import { ChangeEventHandler } from "react"

export type CheckboxProps = {
    onChange:ChangeEventHandler<HTMLInputElement>
    checked:boolean
}