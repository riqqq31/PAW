import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Report from './pages/Report.jsx'
import Animals from './pages/Animals.jsx'
import Catalog from './pages/Catalog.jsx'
import AnimalDetail from './pages/AnimalDetail.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/lapor" element={<Report />} />
        <Route path="/hewan" element={<Animals />} />
        <Route path="/katalog" element={<Catalog />} />
        <Route path="/katalog/:id" element={<AnimalDetail />} />
      </Route>
    </Routes>
  )
}
