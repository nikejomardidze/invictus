export type Member = {
  handle: string
  bio: string
  joined: string[]
  activity: { id: number; world: string; action: string; created_at: string }[]
}
