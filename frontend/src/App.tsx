import { Routes, Route } from 'react-router-dom'
import { PublicLayout } from './components/layout/PublicLayout'
import Home from './components/pages/Home'
import BoatList from './components/Boats/List'
import BoatDetail from './components/Boats/Detail'
import Contact from './components/pages/Contact'
import StaffLogin from './components/Auth/StaffLogin'

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="boats" element={<BoatList />} />
        <Route path="boats/:id" element={<BoatDetail />} />
        <Route path="contact" element={<Contact />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/login" element={<StaffLogin />} />
    </Routes>
  )
}

export default App
