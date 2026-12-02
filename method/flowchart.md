---
title: "Flowchart data"
type: method-data
permalink: false
eleventyExcludeFromCollections: true
steps:
  - step: 1
    label: "A problem is felt"
    next: [2]
    edge: ["we name the problem together"]
  - step: 2
    label: "Options on the table"
    next: [3]
    edge: ["we build a model you can run"]
  - step: 3
    label: "Model running, sliders in hand"
    next: [4, 5]
    edge: ["the option fails on paper", ""]
  - step: 4
    label: "An option fails on paper"
    next: [2]
    edge: ["try another option"]
  - step: 5
    label: "Paths, as the model shows them"
    next: [6]
  - step: 6
    label: "Stakeholders at the table"
    next: [7]
    edge: ["we tell each path as fiction"]
  - step: 7
    label: "The story is told"
    next: [8]
    edge: ["the town decides"]
  - step: 8
    label: "The town commits"
    next: [9]
    edge: ["life goes on"]
  - step: 9
    label: "Living with the choice"
    next: []
    edge: []
---

One entry per node in the front-page flowchart. `_data/method.js` reads this front matter; the body is intentionally empty.
