import { Outlet } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { ScrollToTop } from '../components/ScrollToTop'

export function RootLayout() {
  return (
    <div className="min-h-svh bg-ink transition-[background-color] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]">
      <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}
