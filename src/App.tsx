import './App.css'
// NOTE: must be './app/index', not './app'.
// On case-insensitive filesystems (Windows/macOS), './app' resolves to src/App.tsx
// itself, making App render App forever (blank screen).
import UI from './app/index'

function App() {

  return (
    <>
      <UI />
    </>
  )
}

export default App
