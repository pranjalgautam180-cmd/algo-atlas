export function generateMergeSortFrames(inputArray) {
  const frames = []
  const arr = [...inputArray]

  function pushFrame({ array, comparing = [], sorted = [], note = '' }) {
    frames.push({
      array: [...array],
      comparing,
      pivot: null,
      sorted,
      note,
    })
  }

  function merge(start, mid, end) {
    const left = arr.slice(start, mid + 1)
    const right = arr.slice(mid + 1, end + 1)
    let i = 0
    let j = 0
    let k = start

    while (i < left.length && j < right.length) {
      pushFrame({
        array: arr,
        comparing: [start + i, mid + 1 + j],
        note: `Merging ${left[i]} with ${right[j]}`,
      })

      if (left[i] <= right[j]) {
        arr[k] = left[i]
        i += 1
      } else {
        arr[k] = right[j]
        j += 1
      }
      k += 1

      pushFrame({
        array: arr,
        comparing: [k - 1],
        note: 'A smaller value is placed into the merged section',
      })
    }

    while (i < left.length) {
      arr[k] = left[i]
      i += 1
      k += 1
    }

    while (j < right.length) {
      arr[k] = right[j]
      j += 1
      k += 1
    }

    const sortedIndices = []
    for (let idx = start; idx <= end; idx += 1) sortedIndices.push(idx)

    pushFrame({
      array: arr,
      sorted: sortedIndices,
      note: `Merged subarray ${start}..${end}`,
    })
  }

  function mergeSort(start, end) {
    if (start >= end) return

    const mid = Math.floor((start + end) / 2)
    mergeSort(start, mid)
    mergeSort(mid + 1, end)
    merge(start, mid, end)
  }

  pushFrame({ array: arr, note: 'Starting merge sort' })
  mergeSort(0, arr.length - 1)
  pushFrame({ array: arr, sorted: Array.from({ length: arr.length }, (_, idx) => idx), note: 'Merge sort completed' })

  return frames
}
