/** Erreur qui concerne tout le formulaire, par exemple un mot de passe refusé. */
export function FormError({ message }: { message: string }) {
  return (
    <p role="alert" className="font-medium text-error empty:hidden">
      {message}
    </p>
  )
}
