/** Style et accessibilité communs à tous les champs. À utiliser avec `Field`. */
export function fieldProps(id: string, error?: string, hint?: string) {
  return {
    id,
    name: id,
    'aria-invalid': Boolean(error),
    'aria-describedby': error || hint ? `${id}-help` : undefined,
    className: `min-h-12 w-full rounded-lg border-2 bg-white px-3 ${
      error ? 'border-error' : 'border-ink'
    }`,
  }
}
