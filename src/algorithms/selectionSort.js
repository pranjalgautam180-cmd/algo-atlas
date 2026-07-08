export function generateSelectionSortFrames(inputArray) {
  const frames = []
  const arr = [...inputArray]
  const sortedIndices = new Set()

  function pushFrame({ comparing = [], note = '' }) {
    frames.push({
      array: [...arr],
      comparing,
      pivot: null,
      sorted: [...sortedIndices],
      note,
    })
  }

  for (let i = 0; i < arr.length; i++) {
    let minIndex = i

    for (let j = i + 1; j < arr.length; j++) {
      pushFrame({
        comparing: [i, j],
        note: `Comparing ${arr[i]} with ${arr[j]}`,
      })

      if (arr[j] < arr[minIndex]) {
        minIndex = j
        pushFrame({
          comparing: [i, minIndex],
          note: `New minimum is ${arr[minIndex]}`,
        })
      }
    }

    ;[arr[i], arr[minIndex]] = [arr[minIndex], arr[i]]
    sortedIndices.add(i)
    pushFrame({
      comparing: [i, minIndex],
      note: `${arr[i]} is placed into its final position`,
    })
  }

  pushFrame({ comparing: [], note: 'Selection sort completed' })
  return frames
}
