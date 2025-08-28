import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function App(){
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="container flex-1 py-10"><Outlet /></div>
      <Footer />
    </main>
  )
}
