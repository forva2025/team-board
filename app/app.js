import work from './work.js'
import discussion from './discussion.js'
import feed from './feed.js'
export default {title:"Team issue board",services:{work,discussion,feed},tools:[
  [
    "work",
    "revise",
    "Edit versioned issue",
    {
      "id": "1",
      "version": "1",
      "title": "Update navigation",
      "owner": "Lee",
      "priority": [
        "High",
        "Normal",
        "Low"
      ]
    }
  ],
  [
    "feed",
    "replay",
    "Replay recent events",
    {
      "after": "0",
      "limit": "10"
    }
  ]
],forms:[
  [
    "work",
    "create",
    "Add issue",
    {
      "title": "Review mobile layout"
    }
  ],
  [
    "work",
    "move",
    "Move issue",
    {
      "id": "1",
      "lane": [
        "Doing",
        "Done",
        "Backlog"
      ],
      "version": "1",
      "position": "1"
    }
  ],
  [
    "discussion",
    "comment",
    "Post comment",
    {
      "id": "1",
      "author": "Ada",
      "text": "@Sam please review"
    }
  ],
  [
    "feed",
    "read",
    "Mark updates read",
    {
      "user": "Sam",
      "sequence": "1"
    }
  ]
]}
