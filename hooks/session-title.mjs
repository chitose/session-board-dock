// The command hook half of "Also rename in Claude Code": the mod leaves the name it worked out
// in title-<session>.json when a request is sent; this hook runs on UserPromptSubmit, right
// after, and hands it to Claude Code as the session's title. Nothing to hand over: no output.
// A session is named once, ever: the name is handed over only if the conversation has no name
// yet when this runs. A name file left over from an earlier request (one interrupted, or a run
// where this hook didn't) or one made while the session was renamed is dropped, never applied
// over a name given since. Without the conversation to check, nothing is named.
import { readFileSync, unlinkSync, openSync, readSync, fstatSync, closeSync } from 'node:fs'
import { homedir } from 'node:os'

// Every name a session is given is written into its conversation as one of these lines.
// Claude Code writes it again after each turn, so the end of the file is looked at first.
const NAMED = Buffer.from('"type":"custom-title"')
const TAIL_BYTES = 2_000_000
const CHUNK_BYTES = 4 << 20

// true when the conversation has a name or can't be read; false when it has none or isn't saved yet
function named(path) {
  if (typeof path !== 'string' || !path) return true
  let fd
  try {
    fd = openSync(path, 'r')
  } catch (err) {
    return err?.code !== 'ENOENT'
  }
  try {
    const size = fstatSync(fd).size
    const start = Math.max(0, size - TAIL_BYTES)
    const end = Buffer.alloc(size - start)
    readSync(fd, end, 0, end.length, start)
    if (end.includes(NAMED)) return true
    // None at the end: look from the start, in pieces, keeping the edge between two pieces
    const chunk = Buffer.alloc(CHUNK_BYTES)
    let carry = Buffer.alloc(0)
    for (let pos = 0; pos < start; ) {
      const n = readSync(fd, chunk, 0, Math.min(CHUNK_BYTES, start - pos), pos)
      if (n <= 0) break
      const piece = Buffer.concat([carry, chunk.subarray(0, n)])
      if (piece.includes(NAMED)) return true
      carry = piece.subarray(Math.max(0, piece.length - NAMED.length))
      pos += n
    }
    // a line cut where the end begins
    return Buffer.concat([carry, end.subarray(0, NAMED.length)]).includes(NAMED)
  } catch {
    return true
  } finally {
    closeSync(fd)
  }
}

let input = ''
for await (const chunk of process.stdin) input += chunk
try {
  const { session_id: id, transcript_path: transcript } = JSON.parse(input)
  if (!/^[\w-]+$/.test(id ?? '')) process.exit(0)
  const file = homedir() + '/Library/Application Support/session-board/title-' + id + '.json'
  const { title } = JSON.parse(readFileSync(file, 'utf8'))
  unlinkSync(file)
  if (typeof title === 'string' && title.trim() && !named(transcript)) {
    process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'UserPromptSubmit', sessionTitle: title.trim() } }))
  }
} catch {
  // No name waiting (the usual case), or one that can't be read: Claude's own name stands
}
