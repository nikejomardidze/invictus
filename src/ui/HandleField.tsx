export default function HandleField({ initial }: { initial?: string }) {
  return (
    <label>
      Player handle
      <input
        name="handle"
        autoComplete="username"
        required
        pattern="[A-Za-z0-9_]{3,24}"
        title="3–24 letters, numbers or underscores"
        defaultValue={initial}
        placeholder="your_handle"
      />
    </label>
  )
}
