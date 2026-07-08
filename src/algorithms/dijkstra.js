export function generateDijkstraFrames(graph, startNode) {
  const frames = []
  const nodes = Object.keys(graph)
  const distances = Object.fromEntries(nodes.map((node) => [node, Infinity]))
  const visited = new Set()
  const previous = {}
  distances[startNode] = 0

  function pushFrame(note, active = []) {
    frames.push({
      array: nodes.map((node) => distances[node]),
      comparing: active,
      pivot: null,
      sorted: [...visited],
      note,
    })
  }

  pushFrame(`Starting Dijkstra from ${startNode}`, [startNode])

  while (visited.size < nodes.length) {
    const current = nodes
      .filter((node) => !visited.has(node))
      .sort((a, b) => distances[a] - distances[b])[0]

    if (current === undefined || distances[current] === Infinity) break

    visited.add(current)
    pushFrame(`Relaxing edges from ${current}`, [current])

    for (const [neighbor, weight] of Object.entries(graph[current] || {})) {
      if (visited.has(neighbor)) continue
      const candidate = distances[current] + weight
      if (candidate < distances[neighbor]) {
        distances[neighbor] = candidate
        previous[neighbor] = current
        pushFrame(`Updated ${neighbor} to distance ${candidate}`, [current, neighbor])
      }
    }
  }

  pushFrame('Dijkstra completed', [])
  return frames
}
