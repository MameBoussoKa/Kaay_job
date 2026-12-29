type ChoiceFieldProps = {
  id: string
  label: string
  options: { id: string; name: string }[]
  error?: string
}

/** Petit choix unique, avec toutes les options visibles. */
export function ChoiceField({ id, label, options, error }: ChoiceFieldProps) {
  return (
    <fieldset aria-describedby={error ? `${id}-help` : undefined}>
      <legend className="mb-2 font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.id}
            className={`flex min-h-12 cursor-pointer items-center rounded-lg border-2 bg-white px-4 has-checked:bg-sun has-checked:font-medium has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand ${
              error ? 'border-error' : 'border-ink'
            }`}
          >
            <input type="radio" name={id} value={option.id} className="sr-only" />
            {option.name}
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-help`} className="mt-1.5 text-error">
          {error}
        </p>
      )}
    </fieldset>
  )
}
