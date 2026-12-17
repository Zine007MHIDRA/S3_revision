import { HashRouter, Route, Routes } from 'react-router-dom'
import { Home, ModulePage, Weak } from './components/Pages'

export default function App() {
  return (
    <HashRouter>
      <main className="shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/m/:id" element={<ModulePage />} />
          <Route path="/weak" element={<Weak />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </HashRouter>
  )
}
