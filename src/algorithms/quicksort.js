// This file has ZERO knowledge of React, the DOM, or animation.
// It runs the real algorithm and records a "frame" at every meaningful
// moment. The UI later just picks whichever frame it wants to show.
//
// A frame looks like:
// {
//   array: [5, 2, 9, 1],       // full state of the array at this instant
//   comparing: [1, 2],         // indices currently being compared (or [])
//   pivot: 3,                  // index of the current pivot (or null)
//   sorted: [0],               // indices confirmed to be in final position
//   note: "Comparing 2 and 9" // human-readable caption for this step
// }

export function generateQuickSortFrames(inputArray) {
  const frames = []
  const arr = [...inputArray]
  const sortedIndices = new Set()

  function pushFrame({ comparing = [], pivot = null, note = '' }) {
    frames.push({
      array: [...arr],
      comparing,
      pivot,
      sorted: [...sortedIndices],
      note,
    })
  }

  function partition(low, high) {
    const pivotValue = arr[high]
    pushFrame({
      pivot: high,
      note: `Pivot chosen: ${pivotValue} (index ${high})`,
    })

    let i = low - 1

    for (let j = low; j < high; j++) {
      pushFrame({
        comparing: [j, high],
        pivot: high,
        note: `Comparing ${arr[j]} with pivot ${pivotValue}`,
      })

      if (arr[j] < pivotValue) {
        i++
        ;[arr[i], arr[j]] = [arr[j], arr[i]]
        pushFrame({
          comparing: [i, j],
          pivot: high,
          note: `${arr[j]} < ${pivotValue}, swapped into position ${i}`,
        })
      }
    }

    ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
    sortedIndices.add(i + 1)
    pushFrame({
      pivot: i + 1,
      note: `Pivot ${pivotValue} placed at its final index ${i + 1}`,
    })

    return i + 1
  }

  function quickSort(low, high) {
    if (low < high) {
      const pivotIndex = partition(low, high)
      quickSort(low, pivotIndex - 1)
      quickSort(pivotIndex + 1, high)
    } else if (low === high) {
      sortedIndices.add(low)
    }
  }

  pushFrame({ note: 'Starting array' })
  quickSort(0, arr.length - 1)

  for (let k = 0; k < arr.length; k++) sortedIndices.add(k)
  pushFrame({ note: 'Array fully sorted', sorted: [...sortedIndices] })

  return frames
}
