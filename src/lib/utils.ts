/** Une clases CSS, ignorando las vacías. Lo usan los íconos animados. */
export function cn(...clases: (string | false | null | undefined)[]) {
  return clases.filter(Boolean).join(' ')
}
