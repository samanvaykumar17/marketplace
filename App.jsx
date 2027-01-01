import Catalog from './components/Catalog.jsx'
import Cart from './components/Cart.jsx'


function App() {

  return (
    <div>
    <h1>Samanvay's Marketplace</h1>
    <Cart count="0" />
    <Catalog />
    </div>
  )
}

export default App
