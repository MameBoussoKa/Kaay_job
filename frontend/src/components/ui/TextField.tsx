import type { ComponentProps } from 'react'
import { Field } from './Field'
import { fieldProps } from './fieldProps'

type TextFieldProps = Omit<ComponentProps<'input'>, 'id' | 'name' | 'className'> & {
  id: string
  label: string
  error?: string
  hint?: string
}

export function TextField({ id, label, error, hint, ...props }: TextFieldProps) {
  return (
    <Field id={id} label={label} error={error} hint={hint}>
      <input {...props} {...fieldProps(id, error, hint)} />
    </Field>
  )
}
