import { HashRouter, Route, Routes } from 'react-router-dom'
import CalendarPage from './features/calendar/CalendarPage.jsx'
import DayPage from './features/day/DayPage.jsx'
import ProgressPage from './features/progress/ProgressPage.jsx'

// HashRouter (URLs com #) em vez de BrowserRouter: no GitHub Pages não
// há servidor tratando rotas, então recarregar uma URL como
// /dia/2026-08-12 daria 404. Com hash, a navegação nunca sai de
// index.html, então sempre funciona em hospedagem estática.
function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<CalendarPage />} />
        <Route path="/dia/:data" element={<DayPage />} />
        <Route path="/progresso" element={<ProgressPage />} />
      </Routes>
    </HashRouter>
  )
}

export default App
