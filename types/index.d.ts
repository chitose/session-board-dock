declare module 'claude-code' {
  interface PluginState {
    'session-board-dock': {
      windowOpened: boolean
    }
  }
}

export type WindowOpened = boolean
