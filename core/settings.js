export const portDefault=4160
export const project={
  "id": "team_board",
  "race": 0,
  "collection": "cards",
  "base": 30,
  "denial": [
    "work",
    "move",
    {
      "id": "31",
      "version": "1",
      "position": "1",
      "lane": "Doing"
    }
  ],
  "services": [
    "work",
    "discussion",
    "feed"
  ],
  "delay": 500
}
export const edges={
  "discussion": [
    "feed.append"
  ],
  "feed": [],
  "work": [
    "feed.append",
    "discussion.index"
  ]
}
export const workspace=process.env.LAB_WORKSPACE||'demo'
if(!/^[a-z][a-z0-9_]{0,30}$/.test(workspace))throw Error('Invalid workspace')
