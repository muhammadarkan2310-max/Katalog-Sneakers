import { useState, useEffect } from 'react'
import './App.css'

const ProductCard = ({ item, onDelete }) => {
  return (
    <div className="product-card fade-in">
      <div className="card-header">
        <span className={`type-badge ${item.type.toLowerCase()}`}>{item.type}</span>
        <button onClick={() => onDelete(item.id)} className="delete-btn">&times;</button>
      </div>
      <h3>{item.brand}</h3>
      <div className="card-detail">
        <p>Size: <strong>{item.size}</strong></p>
        <p className="price">Rp {item.price.toLocaleString('id-ID')}</p>
      </div>
    </div>
  )
}

function App() {
  const [sneakers, setSneakers] = useState([
    { id: 1, brand: 'Nike Air Jordan 1', size: 42, price: 2500000, type: 'Basketball' },
    { id: 2, brand: 'Adidas Yeezy 350', size: 40, price: 3200000, type: 'Lifestyle' },
    { id: 3, brand: 'Vans Old Skool', size: 41, price: 800000, type: 'Casual' },
    { id: 4, brand: 'New Balance 550', size: 44, price: 2100000, type: 'Lifestyle' },
  ])

  const [form, setForm] = useState({ brand: '', size: '', price: '', type: 'Lifestyle' })
  const [filter, setFilter] = useState('All')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleAddStock = (e) => {
    e.preventDefault()
    if (!form.brand || !form.size || !form.price) return alert("Isi semua data!")

    const newEntry = {
      ...form,
      id: Date.now(),
      size: parseInt(form.size),
      price: parseInt(form.price)
    }

    setSneakers([newEntry, ...sneakers])
    setForm({ brand: '', size: '', price: '', type: 'Lifestyle' }) // Reset form
  }

  const deleteSneaker = (id) => {
    setSneakers(sneakers.filter(s => s.id !== id))
  }

  const filteredSneakers = filter === 'All' 
    ? sneakers 
    : sneakers.filter(s => s.type === filter)

  return (
    <div className="container">
      <nav className="navbar">
        <div className="nav-content">
          <h2><span>SNEAKER VAULT</span></h2>
          <div className="stats">Stock: <strong>{sneakers.length}</strong></div>
        </div>
      </nav>

      <main>
        <section className="input-section">
          <form onSubmit={handleAddStock} className="modern-form">
            <input name="brand" placeholder="Brand Name (ex: Nike)" value={form.brand} onChange={handleChange} />
            <input name="size" type="number" placeholder="Size" value={form.size} onChange={handleChange} />
            <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} />
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Running">Running</option>
              <option value="Basketball">Basketball</option>
              <option value="Casual">Casual</option>
            </select>
            <button type="submit">Add New Stock</button>
          </form>
        </section>

        <div className="filter-group">
          {['All', 'Lifestyle', 'Running', 'Basketball', 'Casual'].map(cat => (
            <button 
              key={cat} 
              className={filter === cat ? 'active' : ''} 
              onClick={() => setFilter(cat)}
            >{cat}</button>
          ))}
        </div>

        <div className="grid-container">
          {filteredSneakers.length > 0 ? (
            filteredSneakers.map((item) => (
              <ProductCard key={item.id} item={item} onDelete={deleteSneaker} />
            ))
          ) : (
            <p className="empty-msg">No sneakers found in this category.</p>
          )}
        </div>
      </main>
    </div>
  )
}

export default App