function TripCart({ cart, onRemove, onClear }) {
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <section id="trip-cart" className="section cart-section">
      <div className="cart-header">
        <h2>My Trip Planner ({cart.length})</h2>
        {cart.length > 0 && (
          <button className="btn btn-clear" onClick={onClear}>
            Clear All
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <p className="empty-cart">
          Your trip planner is empty. Select some activities above to build your Palamós itinerary.
        </p>
      ) : (
        <div className="cart-content">
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <div>
                  <strong>{item.title}</strong>
                  <span className="cart-item-meta">
                    {item.category} · {item.duration}
                  </span>
                </div>
                <div className="cart-item-actions">
                  <span className="cart-price">
                    {item.price === 0 ? "Free" : `${item.price} €`}
                  </span>
                  <button
                    className="btn-small-remove"
                    onClick={() => onRemove(item.id)}
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-summary">
            <span>Estimated Total:</span>
            <strong>{totalPrice} €</strong>
          </div>
        </div>
      )}
    </section>
  );
}

export default TripCart;