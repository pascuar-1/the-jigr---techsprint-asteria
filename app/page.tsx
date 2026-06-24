'use client'

import { useState } from 'react'

type ActionKey =
  | 'Create Project'
  | 'Manage Data'
  | 'Analytics Dashboard'
  | 'Upload Files'
  | 'User Management'
  | 'Settings'
  | 'Generate Report'
  | 'API Tester'

const validUsers = new Set(['rhiane', 'johan', 'gilbert', 'ivianne'])

const Logo = () => (
  <div className="flex items-center gap-3">
    <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/20 shadow-[0_0_30px_rgba(56,189,248,0.35)]">
      <div className="absolute top-1 left-4 h-10 w-2 -rotate-12 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(56,189,248,0.8)]" />
      <div className="absolute top-2 left-2 h-8 w-2 rotate-12 rounded-full bg-violet-400 shadow-[0_0_18px_rgba(167,139,250,0.8)]" />
      <div className="relative z-10 text-xs font-black tracking-[0.35em] text-white">⚡</div>
    </div>
    <div>
      <div className="text-xs uppercase tracking-[0.4em] text-cyan-300">Light</div>
      <div className="text-lg font-semibold text-white">Pulse</div>
    </div>
  </div>
)

const Navbar = () => (
  <header className="flex items-center justify-between px-6 py-5 sm:px-10">
    <div className="flex items-center gap-4">
      <Logo />
      <div className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
        THE JIGR
      </div>
    </div>
    <div className="hidden sm:block text-xs uppercase tracking-[0.35em] text-slate-400">
      Tech Sprint: Asteria
    </div>
  </header>
)

const NeonButton = ({
  label,
  active,
  onClick,
}: {
  label: string
  active?: boolean
  onClick: () => void
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`group relative flex h-16 w-full items-center justify-center rounded-2xl border border-cyan-400/20 bg-slate-900/80 px-4 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-cyan-300/70 hover:bg-slate-800/95 hover:shadow-[0_0_24px_rgba(34,211,238,0.35)] ${
      active ? 'ring-2 ring-cyan-300/70' : ''
    }`}
  >
    <span className="absolute inset-x-4 top-0 h-0.5 bg-gradient-to-r from-cyan-300 via-violet-500 to-blue-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    {label}
  </button>
)

const LoginForm = ({
  username,
  password,
  onUsernameChange,
  onPasswordChange,
  onSubmit,
  error,
  loading,
}: {
  username: string
  password: string
  onUsernameChange: (value: string) => void
  onPasswordChange: (value: string) => void
  onSubmit: () => void
  error: string
  loading: boolean
}) => (
  <div className="mx-auto w-full max-w-md rounded-[32px] border border-cyan-400/10 bg-slate-950/80 p-8 shadow-[0_0_80px_rgba(14,165,233,0.12)] backdrop-blur-xl">
    <div className="mb-6 space-y-3 text-center">
      <div className="text-sm uppercase tracking-[0.35em] text-cyan-300">Access Panel</div>
      <h1 className="text-3xl font-semibold text-white">THE JIGR</h1>
      <p className="text-sm text-slate-400">Use your credentials to enter the control dashboard.</p>
    </div>
    <div className="space-y-5">
      <label className="block text-sm text-slate-200">
        Username
        <input
          value={username}
          onChange={(e) => onUsernameChange(e.target.value)}
          className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-400/20"
          placeholder="rhiane"
        />
      </label>
      <label className="block text-sm text-slate-200">
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
          className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-400/20"
          placeholder="12345"
        />
      </label>
      {error && <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</div>}
      <button
        type="button"
        onClick={onSubmit}
        disabled={loading}
        className="inline-flex w-full items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(56,189,248,0.35)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(167,139,250,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Verifying...' : 'Login'}
      </button>
    </div>
  </div>
)

const Dashboard = ({
  onAction,
  activeAction,
  onLogout,
}: {
  onAction: (action: ActionKey) => void
  activeAction: ActionKey | null
  onLogout: () => void
}) => {
  const actions: ActionKey[] = [
    'Create Project',
    'Manage Data',
    'Analytics Dashboard',
    'Upload Files',
    'User Management',
    'Settings',
    'Generate Report',
    'API Tester',
  ]

  return (
    <div className="space-y-8 px-6 pb-10 pt-6 sm:px-10">
      <div className="flex flex-col gap-4 rounded-[32px] border border-cyan-400/10 bg-slate-950/80 p-6 shadow-[0_0_80px_rgba(14,165,233,0.12)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Control Panel</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Dashboard</h2>
          <p className="mt-2 text-sm text-slate-400">Monitor and manage your network tools.</p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="rounded-3xl border border-slate-700 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-slate-800 hover:shadow-[0_0_20px_rgba(56,189,248,0.2)]"
        >
          Logout
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => (
          <NeonButton
            key={action}
            label={action}
            active={activeAction === action}
            onClick={() => onAction(action)}
          />
        ))}
      </div>
    </div>
  )
}

export default function Page() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeAction, setActiveAction] = useState<ActionKey | null>(null)
  const [modalAction, setModalAction] = useState<ActionKey | null>(null)

  const handleLogin = () => {
    setError('')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      if (validUsers.has(username.toLowerCase()) && password === '12345') {
        setIsLoggedIn(true)
        setUsername('')
        setPassword('')
      } else {
        setError('Invalid username or password.')
      }
    }, 1000)
  }

  const handleAction = (action: ActionKey) => {
    console.log(`${action} clicked`)
    setActiveAction(action)
    setModalAction(action)
  }

  const closeModal = () => setModalAction(null)

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),transparent_26%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.16),transparent_22%),linear-gradient(180deg,#020617_0%,#020617_100%)]" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col">
        <Navbar />
        <div className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
          {!isLoggedIn ? (
            <LoginForm
              username={username}
              password={password}
              onUsernameChange={setUsername}
              onPasswordChange={setPassword}
              onSubmit={handleLogin}
              error={error}
              loading={loading}
            />
          ) : (
            <Dashboard onAction={handleAction} activeAction={activeAction} onLogout={() => setIsLoggedIn(false)} />
          )}
        </div>
      </div>

      {modalAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-6">
          <div className="w-full max-w-lg rounded-[32px] border border-cyan-400/20 bg-slate-900/95 p-8 shadow-[0_0_80px_rgba(56,189,248,0.25)] backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Action Preview</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{modalAction}</h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full border border-slate-700 bg-slate-950/90 p-3 text-slate-200 transition hover:bg-slate-800"
              >
                ✕
              </button>
            </div>
            <div className="mt-6 space-y-4 text-slate-300">
              <p>
                Placeholder panel for <span className="font-semibold text-white">{modalAction}</span>. This control is ready for hackathon expansion.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    console.log(`${modalAction} action confirmed`)
                    closeModal()
                  }}
                  className="rounded-3xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-slate-800"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
