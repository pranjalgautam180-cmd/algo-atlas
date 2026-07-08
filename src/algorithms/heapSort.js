export function generateHeapSortFrames(inputArray) {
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

  function heapify(n, i) {
    let largest = i
    const left = 2 * i + 1
    const right = 2 * i + 2

    if (left < n && arr[left] > arr[largest]) largest = left
    if (right < n && arr[right] > arr[largest]) largest = right

    if (largest !== i) {
      pushFrame({ comparing: [i, largest], note: `Heapifying ${arr[i]} and ${arr[largest]}` })
      ;[arr[i], arr[largest]] = [arr[largest], arr[i]]
      pushFrame({ comparing: [i, largest], note: `Swapped values to preserve the heap property` })
      heapify(n, largest)
    }
  }

  for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
    heapify(arr.length, i)
  }

  for (let end = arr.length - 1; end > 0; end--) {
    pushFrame({ comparing: [0, end], note: `Moving max value ${arr[0]} to index ${end}` })
    ;[arr[0], arr[end]] = [arr[end], arr[0]]
    sortedIndices.add(end)
    pushFrame({ comparing: [0, end], note: `Placed the next largest value into position` })
    heapify(end, 0)
  }

  sortedIndices.add(0)
  pushFrame({ comparing: [], note: 'Heap sort completed' })
  return frames
}
