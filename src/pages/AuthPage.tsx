import AuthForm from '../features/authentication/AuthForm'

export default function AuthPage({ mode }: { mode: 'register' | 'login' }) {
  return (
    <section className="account">
      <AuthForm key={mode} mode={mode} />
    </section>
  )
}
