type ProviderAvatarProps = { name: string; className?: string }

/** Initiales de l'artisan, tant qu'il n'y a pas de photo. */
export function ProviderAvatar({
  name,
  className = 'size-14 text-lg',
}: ProviderAvatarProps) {
  const words = name.split(' ')
  const initials = `${words.at(0)?.[0] ?? ''}${words.at(-1)?.[0] ?? ''}`

  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-xl bg-brand font-semibold text-sun ${className}`}
    >
      {initials}
    </span>
  )
}
