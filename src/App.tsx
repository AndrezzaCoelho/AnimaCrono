import { HashRouter, useLocation } from 'react-router-dom'
import Header from './components/Header/header'
import Footer from './components/Footer/Footer'
import AppRoutes from './routes/AppRoutes'

function AppContent() {
  const location = useLocation()
  
  const paginasSemLayout = ['/login', '/cadastro']
  const esconderLayout = paginasSemLayout.includes(location.pathname)

  if (esconderLayout) {
    return <AppRoutes />
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <Header />
      
      <main style={{ 
        flex: 1,
        paddingTop: '60px' 
      }}>
        <AppRoutes />
      </main>
      
      <Footer />
    </div>
  )
}

function App() {
  // HashRouter: o site fica num subcaminho do GitHub Pages (/AnimaCrono/).
  // Com BrowserRouter sem basename nenhuma rota casava e a área principal
  // ficava em branco; com hash, navegação e recarregamento funcionam no Pages.
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  )
}

export default App
