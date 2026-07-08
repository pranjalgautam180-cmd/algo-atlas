export function generateInsertionSortFrames(inputArray) {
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

  for (let i = 1; i < arr.length; i++) {
    let j = i
    pushFrame({ comparing: [i], note: `Starting insertion at index ${i}` })

    while (j > 0 && arr[j - 1] > arr[j]) {
      pushFrame({ comparing: [j - 1, j], note: `${arr[j - 1]} > ${arr[j]}, swapping them` })
      ;[arr[j - 1], arr[j]] = [arr[j], arr[j - 1]]
      j -= 1
    }

    sortedIndices.add(i)
    pushFrame({ comparing: [j], note: `Inserted ${arr[j]} into the sorted section` })
  }

  for (let i = 0; i < arr.length; i++) sortedIndices.add(i)
  pushFrame({ comparing: [], note: 'Insertion sort completed' })
  return frames
}
