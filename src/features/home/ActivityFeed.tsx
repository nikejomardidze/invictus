import { findWorld } from '../../data/catalog'
import type { Member } from '../authentication/types'
export default function ActivityFeed({
  activity,
}: {
  activity: Member['activity']
}) {
  return (
    <div>
      <h2>Recent activity</h2>
      {activity.length ? (
        activity.map((a) => (
          <div className="line" key={a.id}>
            {a.action} {findWorld(a.world)?.name}
            <small>{new Date(a.created_at).toLocaleString()}</small>
          </div>
        ))
      ) : (
        <p>Your membership activity will appear here.</p>
      )}
    </div>
  )
}
