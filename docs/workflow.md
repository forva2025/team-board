# Team issue board

Start with the [repository README](../README.md).

Move card 1 into Doing, then repeat the stale version to see the conflict. Tag @Sam in a comment. The feed assigns a sequence to each change and stores read cursors. Open two browser tabs to observe polling-based synchronization. The board uses dense integer positions.

## Service commands

- **work** · `create` — Add issue title
- **work** · `move` — Move issue id, lane, version, position
- **discussion** · `comment` — Post comment id, author, text
- **feed** · `read` — Mark updates read user, sequence

## Verification

Run `npm test` from this repository.


## Extended workflow

Use the current version for title, owner and priority edits. Concurrent moves invalidate stale edits. On a conflict read the latest card before submitting again. Replay accepts an exclusive cursor and a page size up to 100. It returns a summary without advancing read state. Mark updates read separately.

### Edit versioned issue

POST /v1/work/revise

    {"id":"1","version":"1","title":"Update navigation","owner":"Lee","priority":"High"}

### Replay recent events

POST /v1/feed/replay

    {"after":"0","limit":"10"}

[Access, backup and recovery](OPERATIONS.md)

## Staging verification

Race edits with a move. Confirm only the accepted edit reaches the feed. Replay the latest page and compare its sequence with the cursor before marking it read.

Run `npm run contract` to inspect field definitions and `npm run smoke` to verify the local service flow.

### Release gaps

Add membership, offline drafts, drag-and-drop and event streaming.
