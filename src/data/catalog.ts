import worlds from './worlds.json'
export { worlds }
export type World = (typeof worlds)[number]
export const games = [...new Set(worlds.map((world) => world.game))]
export const findWorld = (id: string) => worlds.find((world) => world.id === id)
