export function generateBinarySearchFrames(inputArray, target) {
  const frames = []
  const arr = [...inputArray]
  let left = 0
  let right = arr.length - 1

  function pushFrame({ comparing = [], note = '' }) {
    frames.push({
      array: [...arr],
      comparing,
      pivot: null,
      sorted: [],
      note,
    })
  }

  pushFrame({ note: `Searching for ${target}` })

  while (left <= right) {
    const mid = Math.floor((left + right) / 2)

    pushFrame({
      comparing: [left, mid, right],
      note: `Checking middle index ${mid} with value ${arr[mid]}`,
    })

    if (arr[mid] === target) {
      pushFrame({
        comparing: [mid],
        note: `Found ${target} at index ${mid}`,
      })
      return frames
    }

    if (arr[mid] < target) {
      left = mid + 1
      pushFrame({
        comparing: [left, right],
        note: `Target is larger, moving right to index ${left}`,
      })
    } else {
      right = mid - 1
      pushFrame({
        comparing: [left, right],
        note: `Target is smaller, moving left to index ${right}`,
      })
    }
  }

  pushFrame({ note: `${target} is not present in the array` })
  return frames
}
