export interface BoardRow {
  id: string
  title: string
  cwd: string
  status: 'idle' | 'working' | 'needs-you'
  step: string
  ask: string
  done: string
  active: string[]
  pending: string[]
  statusSince: number
  isMe: boolean
}

declare module 'claude-code' {
  interface PluginState {
    'session-board-dock': {
      rows: BoardRow[]
    }
  }
}
