import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import DocPage from './components/DocPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DocPage />} />
        <Route path=":slug" element={<DocPage />} />
        <Route path="*" element={<DocPage />} />
      </Route>
    </Routes>
  )
}
