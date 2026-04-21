import { memo } from 'react'
import CartItem from './CartItem'

function CartList({ items, onDecrease, onIncrease, onRemove }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onDecrease={() => onDecrease(item)}
          onIncrease={() => onIncrease(item)}
          onRemove={() => onRemove(item)}
        />
      ))}
    </div>
  )
}

export default memo(CartList)
