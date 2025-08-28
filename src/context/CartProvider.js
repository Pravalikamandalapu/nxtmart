import {Component} from 'react'
import CartContext from './CartContext'

class CartProvider extends Component {
  state = {
    cartList: JSON.parse(localStorage.getItem('cartData')) || [],
  }

  componentDidUpdate() {
    const {cartList} = this.state
    localStorage.setItem('cartData', JSON.stringify(cartList))
  }

  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  incrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(eachCartItem =>
        id === eachCartItem.id
          ? {...eachCartItem, quantity: eachCartItem.quantity + 1}
          : eachCartItem,
      ),
    }))
  }

  decrementCartItemQuantity = id => {
    const {cartList} = this.state
    const productObject = cartList.find(eachCartItem => eachCartItem.id === id)
    if (productObject.quantity > 1) {
      this.setState(prevState => ({
        cartList: prevState.cartList.map(eachCartItem =>
          id === eachCartItem.id
            ? {...eachCartItem, quantity: eachCartItem.quantity - 1}
            : eachCartItem,
        ),
      }))
    } else {
      this.removeCartItem(id)
    }
  }

  removeCartItem = id => {
    const {cartList} = this.state
    const updatedCartList = cartList.filter(
      eachCartItem => eachCartItem.id !== id,
    )
    this.setState({cartList: updatedCartList})
  }

  addCartItem = product => {
    const {cartList} = this.state
    const productObject = cartList.find(
      eachCartItem => eachCartItem.id === product.id,
    )

    if (productObject) {
      this.setState(prevState => ({
        cartList: prevState.cartList.map(eachCartItem =>
          productObject.id === eachCartItem.id
            ? {
                ...eachCartItem,
                quantity: eachCartItem.quantity + product.quantity,
              }
            : eachCartItem,
        ),
      }))
    } else {
      const updatedCartList = [...cartList, product]
      this.setState({cartList: updatedCartList})
    }
  }

  render() {
    const {children} = this.props
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          removeAllCartItems: this.removeAllCartItems,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
        }}
      >
        {children}
      </CartContext.Provider>
    )
  }
}

export default CartProvider
