import { Field } from './Field'
import { fieldProps } from './fieldProps'

type SelectFieldProps = {
  id: string
  label: string
  placeholder: string
  options: { id: string; name: string }[]
  error?: string
}

export function SelectField({
  id,
  label,
  placeholder,
  options,
  error,
}: SelectFieldProps) {
  return (
    <Field id={id} label={label} error={error}>
      <select defaultValue="" {...fieldProps(id, error)}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
    </Field>
  )
}
