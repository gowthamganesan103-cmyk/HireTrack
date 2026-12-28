import { BrowserRouter } from 'react-router-dom'
import { ApplicationProvider } from './context/ApplicationProvider.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

function App() {
  return (
    <ApplicationProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ApplicationProvider>
  )
}

export default App
