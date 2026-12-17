import {
  index,
  integer,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core'

export const players = pgTable('players', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  handle: text('handle').notNull().unique(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  bio: text('bio').default('').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
})

export const memberships = pgTable(
  'memberships',
  {
    player: integer('player')
      .notNull()
      .references(() => players.id, { onDelete: 'cascade' }),
    world: text('world').notNull(),
    joinedAt: timestamp('joined_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (t) => [primaryKey({ columns: [t.player, t.world] })],
)

export const activity = pgTable(
  'activity',
  {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    player: integer('player')
      .notNull()
      .references(() => players.id, { onDelete: 'cascade' }),
    world: text('world').notNull(),
    action: text('action', { enum: ['Joined', 'Left'] }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (t) => [index('activity_person').on(t.player, t.id.desc())],
)

// Only revoked JWT IDs are saved. The signed tokens stay in browser cookies.
export const revokedTokens = pgTable(
  'revoked_tokens',
  {
    jti: uuid('jti').primaryKey(),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  },
  (t) => [index('revoked_expiry').on(t.expiresAt)],
)

export type Player = typeof players.$inferSelect
export type NewPlayer = typeof players.$inferInsert
