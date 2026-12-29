import type { ComponentProps } from 'react'
import { Field } from './Field'
import { fieldProps } from './fieldProps'

type TextAreaFieldProps = Omit<
  ComponentProps<'textarea'>,
  'id' | 'name' | 'className'
> & {
  id: string
  label: string
  error?: string
}

export function TextAreaField({ id, label, error, ...props }: TextAreaFieldProps) {
  const { className, ...fieldAttributes } = fieldProps(id, error)

  return (
    <Field id={id} label={label} error={error}>
      <textarea
        rows={3}
        className={`${className} py-2.5`}
        {...props}
        {...fieldAttributes}
      />
    </Field>
  )
}
