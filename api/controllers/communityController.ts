import type { RequestHandler } from 'express'
import { readFileSync } from 'node:fs'
import { and, eq } from 'drizzle-orm'
import { db } from '../db/connection.ts'
import { memberships, activity } from '../db/schema.ts'

const catalog: { id: string }[] = JSON.parse(
  readFileSync(new URL('../../src/data/worlds.json', import.meta.url), 'utf8'),
)

export const setMembership: RequestHandler = async (req, res) => {
  const { join } = req.body
  const player = res.locals.identity!.playerId
  const world = req.params.world
  if (typeof world !== 'string' || !catalog.some((w) => w.id === world)) {
    res.status(404).json({ error: 'Unknown world.' })
    return
  }
  // Only record an event when the membership actually changed.
  await db.transaction(async (tx) => {
    const changes = join
      ? await tx
          .insert(memberships)
          .values({ player, world })
          .onConflictDoNothing()
          .returning()
      : await tx
          .delete(memberships)
          .where(
            and(eq(memberships.player, player), eq(memberships.world, world)),
          )
          .returning()
    if (changes.length)
      await tx
        .insert(activity)
        .values({ player, world, action: join ? 'Joined' : 'Left' })
  })
  res.json({ ok: true })
}
