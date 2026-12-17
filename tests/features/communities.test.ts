import { it, expect } from 'vitest'
import { worlds } from '../../src/data/catalog'
import { filterWorlds } from '../../src/features/communities/filterWorlds'
it('combines search, game and membership filters', () => {
  expect(
    filterWorlds(worlds, ' SURVIVAL ', 'Minecraft', ['eidolon']).map(
      (w) => w.id,
    ),
  ).toEqual(['eidolon'])
  expect(filterWorlds(worlds, '', 'Minecraft', [])).toHaveLength(0)
  expect(filterWorlds(worlds, 'eidolon', 'Valorant')).toHaveLength(0)
})
