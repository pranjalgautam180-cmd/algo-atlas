import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Algorithms from './pages/Algorithms.jsx'
import QuickSortVisualizer from './pages/QuickSortVisualizer.jsx'
import BubbleSortVisualizer from './pages/BubbleSortVisualizer.jsx'
import SelectionSortVisualizer from './pages/SelectionSortVisualizer.jsx'
import MergeSortVisualizer from './pages/MergeSortVisualizer.jsx'
import InsertionSortVisualizer from './pages/InsertionSortVisualizer.jsx'
import HeapSortVisualizer from './pages/HeapSortVisualizer.jsx'
import BinarySearchVisualizer from './pages/BinarySearchVisualizer.jsx'
import DijkstraVisualizer from './pages/DijkstraVisualizer.jsx'
import Tracker from './pages/Tracker.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/algorithms" element={<Algorithms />} />
        <Route path="/visualize/quicksort" element={<QuickSortVisualizer />} />
        <Route path="/visualize/bubblesort" element={<BubbleSortVisualizer />} />
        <Route path="/visualize/selectionsort" element={<SelectionSortVisualizer />} />
        <Route path="/visualize/mergesort" element={<MergeSortVisualizer />} />
        <Route path="/visualize/insertionsort" element={<InsertionSortVisualizer />} />
        <Route path="/visualize/heapsort" element={<HeapSortVisualizer />} />
        <Route path="/visualize/binarysearch" element={<BinarySearchVisualizer />} />
        <Route path="/visualize/dijkstra" element={<DijkstraVisualizer />} />
        <Route path="/tracker" element={<Tracker />} />
      </Route>
    </Routes>
  )
}
