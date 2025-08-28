// App.js
import {Component} from 'react'
import {Route, Switch} from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartProvider from './context/CartProvider'   // ✅ new import
import './App.css'

class App extends Component {
  render() {
    return (
      <CartProvider>
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="*" component={NotFound} />
        </Switch>
      </CartProvider>
    )
  }
}

export default App
