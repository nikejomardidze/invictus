import type { World } from '../../data/catalog'
export function filterWorlds(
  worlds: World[],
  q: string,
  game: string,
  joined?: string[],
) {
  const term = q.trim().toLowerCase()
  return worlds.filter(
    (w) =>
      (!joined || joined.includes(w.id)) &&
      (!game || game === w.game) &&
      [w.name, w.mode, w.game].join(' ').toLowerCase().includes(term),
  )
}
