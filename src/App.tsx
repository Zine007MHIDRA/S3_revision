import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Plan } from './components/Plan'
import { AllSheets, Home, MethodsPage, ModulePage, SheetPage, Weak } from './components/Pages'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/m/:id" element={<ModulePage />} />
          <Route path="/weak" element={<Weak />} />
          <Route path="/fiche/:id" element={<SheetPage />} />
          <Route path="/methodes/:id" element={<MethodsPage />} />
          <Route path="/fiches" element={<AllSheets />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <main className="shell">
          <AnimatedRoutes />
        </main>
      </MotionConfig>
    </HashRouter>
  )
}
