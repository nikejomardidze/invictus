import type { RequestHandler } from 'express'
import { desc, eq } from 'drizzle-orm'
import { db } from '../db/connection.ts'
import { players, memberships, activity } from '../db/schema.ts'

export const currentUser: RequestHandler = async (_req, res) => {
  const id = res.locals.identity?.playerId
  if (!id) {
    res.json(null)
    return
  }
  const [player] = await db
    .select({ handle: players.handle, bio: players.bio })
    .from(players)
    .where(eq(players.id, id))
  if (!player) {
    res.json(null)
    return
  }
  const [joined, events] = await Promise.all([
    db
      .select({ world: memberships.world })
      .from(memberships)
      .where(eq(memberships.player, id))
      .orderBy(desc(memberships.joinedAt)),
    db
      .select({
        id: activity.id,
        world: activity.world,
        action: activity.action,
        created_at: activity.createdAt,
      })
      .from(activity)
      .where(eq(activity.player, id))
      .orderBy(desc(activity.id))
      .limit(10),
  ])
  res.json({
    ...player,
    joined: joined.map((row) => row.world),
    activity: events,
  })
}

export const editProfile: RequestHandler = async (req, res) => {
  const { handle, bio } = req.body
  await db
    .update(players)
    .set({ handle, bio })
    .where(eq(players.id, res.locals.identity!.playerId))
  res.json({ ok: true })
}
