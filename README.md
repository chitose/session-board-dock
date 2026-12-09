# Session Board Dock

A Claude Code mod that shows every Claude Code session on your computer in a **docked pane beside the chat**, with a live summary of each: ✓ what it did, ▶ what it's doing, · what's next, ! what's waiting on you. Sessions are ordered: needs you, working, idle.

A fork of [Session Board](https://github.com/KiranPothana/session-board) by Kiran Pothana (MIT). It keeps the original's session tracking and summaries, and replaces its standalone window app with a pane.

Click a session's name to open it: Claude Desktop sessions in Desktop, Remote Control ones on claude.ai, terminal ones by bringing their window forward.

## Install

```
/plugin install session-board-dock --marketplace chitose/session-board-dock
```

Answer `y` to add the marketplace, then pick a scope. The pane opens when a session starts; `/session-board-dock` opens it (a pane opened automatically shows only on a wide window).

Disable the original `session-board` plugin if you have it, or both will make summary calls.

## License

MIT, see [LICENSE](LICENSE).
