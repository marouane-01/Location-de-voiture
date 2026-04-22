import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { RootLayout } from './layouts/RootLayout'
import { BookPage } from './pages/BookPage'
import { FleetPage } from './pages/FleetPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { VehiclePage } from './pages/VehiclePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="fleet" element={<FleetPage />} />
          <Route path="vehicles/:vehicleId" element={<VehiclePage />} />
          <Route path="book" element={<BookPage />} />
          <Route path="book/:vehicleId" element={<BookPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
