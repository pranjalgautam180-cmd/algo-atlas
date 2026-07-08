export function generateBubbleSortFrames(inputArray) {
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
    for (let j = 0; j < arr.length - i - 1; j++) {
      pushFrame({
        comparing: [j, j + 1],
        note: `Comparing ${arr[j]} and ${arr[j + 1]}`,
      })

      if (arr[j] > arr[j + 1]) {
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        pushFrame({
          comparing: [j, j + 1],
          note: `${arr[j + 1]} is larger, so they swap`,
        })
      }
    }

    sortedIndices.add(arr.length - 1 - i)
    pushFrame({
      comparing: [],
      note: `The last value is now fixed at index ${arr.length - 1 - i}`,
    })
  }

  pushFrame({
    comparing: [],
    note: 'Bubble sort completed',
  })

  return frames
}
