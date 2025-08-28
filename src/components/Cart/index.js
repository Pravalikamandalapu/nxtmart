import Header from '../Header'

import CartListView from '../CartListView'

import CartContext from '../../context/CartContext'
import EmptyCartView from '../EmptyCartView'

import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value
      const showEmptyView = cartList.length === 0
      const onClickRemoveAllBtn = () => {
        removeAllCartItems()
      }
      const totalPrice = cartList.reduce((acc, item) => {
        const price = Number(item.price.toString().replace(/[^0-9]/g, '')) // ✅ FIXED
        const quantity = Number(item.quantity) || 0 // ✅ FIXED
        return acc + price * quantity
      }, 0)
      return (
        <>
          <Header />
          <div className="cart-container">
            {showEmptyView ? (
              <EmptyCartView />
            ) : (
              <div className="cart-content-container">
                <h1 className="cart-heading">My Cart</h1>
                <button
                  type="button"
                  className="remove-all-btn"
                  onClick={onClickRemoveAllBtn}
                >
                  Remove All
                </button>
                <CartListView cartList={cartList} />
                <div className="cart-total-container">
                  <p data-testid="total-price">{totalPrice}</p>
                </div>
              </div>
            )}
          </div>
        </>
      )
    }}
  </CartContext.Consumer>
)
export default Cart
