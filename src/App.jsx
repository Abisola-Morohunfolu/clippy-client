import { ClipForm } from './components/ClipForm'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Clippy - Video Clip Creator</h1>
        <p>Create clips from online videos with ease</p>
      </header>
      <main className="app-main">
        <ClipForm />
      </main>
      <footer className="app-footer">
        <p>Powered by clippy API</p>
      </footer>
    </div>
  )
}

export default App
