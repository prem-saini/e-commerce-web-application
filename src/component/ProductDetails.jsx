import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function ProductDetails({ product: initialProduct }) {
  const params = useParams?.() || {};
  const idFromUrl = params.id;
  const productId = idFromUrl ?? '1';

  const [product, setProduct] = useState(initialProduct || null);
  const [loading, setLoading] = useState(!initialProduct);
  const [error, setError] = useState(null);

  
  const [cartItems, setCartItems] = useState([]);
  const [totalValue, setTotalValue] = useState(0);

  
  useEffect(() => {
    if (initialProduct) return;

    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch((err) => setError(err.message || 'Failed to load product'))
      .finally(() => setLoading(false));
  }, [productId, initialProduct]);

 
  useEffect(() => {
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    setTotalValue(total);
  }, [cartItems]);

  
  const handleAddToCart = () => {
    if (product) {
      setCartItems((prev) => [...prev, product]);
      alert(`${product.title} added to cart!`);
    }
  };

 
  const handleRemoveFromCart = (index) => {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1);
    setCartItems(updatedCart);
  };

  if (loading) return <div style={{ padding: 16 }}>Loading product...</div>;
  if (error) return <div style={{ padding: 16, color: 'crimson' }}>Error: {error}</div>;
  if (!product) return null;

  return (
    <>
     <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: '#333',
          color: 'white',
          padding: '10px 20px',
          fontSize: 16,
          maxHeight: '40vh',
          overflowY: 'auto',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div> Total Items: {cartItems.length}</div>
          <div> Total Value: ${totalValue.toFixed(2)}</div>
        </div>

        {cartItems.length > 0 && (
          <div style={{ marginTop: '10px' }}>
            {cartItems.map((item, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '5px 0',
                  borderBottom: '1px solid #555',
                }}
              >
                <div style={{ fontSize: 14 }}>{item.title}</div>
                <div>
                  <span>${item.price.toFixed(2)}</span>
                  <button
                    onClick={() => handleRemoveFromCart(index)}
                    style={{
                      marginLeft: '10px',
                      padding: '5px 10px',
                      border: 'none',
                      backgroundColor: 'red',
                      color: 'white',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div
        style={{
          padding: '1rem',
          border: '1px solid #e6e6e6',
          borderRadius: 8,
          background: '#fff',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          maxWidth: 900,
          margin: '0 auto',
          marginTop: '100px',
        }}
      >
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: 220,
              height: 220,
              objectFit: 'contain',
              background: '#fafafa',
              borderRadius: 6,
            }}
          />
          <div style={{ flex: 1 }}>
            <h2 style={{ margin: '0 0 0.5rem' }}>{product.title}</h2>
            <div style={{ color: '#666', marginBottom: '0.75rem' }}>{product.category}</div>
            <p style={{ color: '#333', lineHeight: 1.4 }}>{product.description}</p>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: '1rem',
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 700 }}>
                ${Number(product.price).toFixed(2)}
              </div>
              <div style={{ fontSize: 14, color: '#333' }}>
                Rating: {product.rating?.rate ?? '—'} ({product.rating?.count ?? 0})
              </div>
            </div>
            <div>
              <button
                onClick={handleAddToCart}
                style={{
                  fontSize: 14,
                  color: 'white',
                  backgroundColor: 'blue',
                  border: 'none',
                  padding: '10px',
                  marginTop: '10px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      
     
    </>
  );
}
