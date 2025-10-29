import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();


useEffect(() => {
  fetch('https://fakestoreapi.com/products')
    .then((response) => response.json())
    .then((data) => setProducts(data))
    .catch((error) => setError(error.message))
    .finally(() => setLoading(false));
}, []);


  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '1rem',
    padding: '1rem',
    marginBottom:"10px"
  };

  const cardStyle = {
    border: '1px solid #e6e6e6',
    borderRadius: 8,
    padding: '0.75rem',
    background: '#fff',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
    
    
  };

  const imgStyle = {
    width: '100%',
    height: 160,
    objectFit: 'contain',
    marginBottom: 8,
    background: '#fafafa',
    borderRadius: 4
  };
  const productDetailsPage = (id) => {
   navigate(`/product/${id}`);
  };

  if (loading) return <div style={{ padding: 20 }}>Loading products…</div>;
  if (error) return <div style={{ padding: 20, color: 'white' }}>Error: {error}</div>;

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <h2 style={{ padding: '1rem' }}>Products</h2>
      <div style={gridStyle}>
        {products.map((item) => (
          <div key={item.id} style={cardStyle} onClick={() => productDetailsPage(item.id)}>
            <img src={item.image} alt={item.title} style={imgStyle} />
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: 14, margin: '0 0 8px', height: 40, overflow: 'hidden' }}>{item.title}</h3>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>${item.price.toFixed(2)}</div>
              <div style={{ fontSize: 12, color: '#666', marginBottom: 8 }}>{item.category}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
              <div style={{ fontSize: 12, color: '#333' }}>Rating: {item.rating?.rate ?? '—'} ({item.rating?.count ?? 0})</div>
              <button style={{ padding: '6px 10px', borderRadius: 6, border: 'none', background: '#1976d2', color: '#fff', cursor: 'pointer' }}>Buy</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
