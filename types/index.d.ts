export interface BoardItem {
  text: string
  active: boolean
  waitsOnYou: boolean
}

export interface BoardRow {
  id: string
  status: 'idle' | 'working' | 'needs-you'
  since: number
  name: string
  chip: 'DESKTOP' | 'RC' | 'CLI'
  task: string
  ask: string
  side: string
  paused: string
  done: string
  request: string
  step: string
  items: BoardItem[]
  fromTaskList: boolean
}

declare module 'claude-code' {
  interface PluginState {
    'session-board-dock': {
      rows: BoardRow[]
    }
  }
}
