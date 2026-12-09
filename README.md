# Session Board Dock

A Claude Code mod that shows every Claude Code session on your computer in the **Session Board window**, with a live summary of each: ✓ what it did, ▶ what it's doing, · what's next, ! what's waiting on you. **Click a session's name to open it**: Claude Desktop sessions open in Desktop (packaged installs too), Remote Control ones on claude.ai, terminal ones by bringing their window forward.

A fork of [Session Board](https://github.com/KiranPothana/session-board) by Kiran Pothana (MIT). It keeps the original's session tracking, summaries and window, and changes the window to find Claude Desktop sessions through Claude Code's session registry, so navigation works where the original's lookup finds nothing.

Windows only for now.

## Install

```
/plugin install session-board-dock --marketplace chitose/session-board-dock
```

Answer `y` to add the marketplace, then pick a scope.

Then build and install the window once (needs Node.js and Rust with MSVC), from a clone of this repository:

```powershell
powershell -ExecutionPolicy Bypass -File app\install-window.ps1
```

It goes to `%LOCALAPPDATA%\Programs\Session Board Dock\session-board-dock.exe`. The window opens when a session starts; `/session-board-dock` brings it back.

Disable the original `session-board` plugin if you have it, or both will make summary calls.

## License

MIT, see [LICENSE](LICENSE).
