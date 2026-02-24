import React, { useState } from 'react';

const App = () => {
  const [currentView, setCurrentView] = useState('menu'); // 'menu', 'cart', 'checkout'

  // Sample menu data
  const menuItems = [
    { id: 1, name: 'Hamburguesa Clásica', description: 'Carne, lechuga, tomate, cebolla', price: 8.50, category: 'Platos Principales' },
    { id: 2, name: 'Pizza Margherita', description: 'Tomate, mozzarella, albahaca', price: 10.00, category: 'Platos Principales' },
    { id: 3, name: 'Ensalada César', description: 'Lechuga romana, crutones, parmesano', price: 6.75, category: 'Entrantes' },
    { id: 4, name: 'Sopa del Día', description: 'Sopa variada según disponibilidad', price: 4.25, category: 'Entrantes' },
    { id: 5, name: 'Helado Artesanal', description: 'Sabores: fresa, chocolate, vainilla', price: 3.50, category: 'Postres' },
  ];

  // Group items by category
  const groupedItems = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="app">
      <header className="header">
        <h1>Nuestro Menú Digital</h1>
      </header>

      <main className="main-content">
        <section className="menu-section">
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category} className="category">
              <h2>{category}</h2>
              <div className="items-grid">
                {items.map(item => (
                  <div key={item.id} className="item-card">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <span className="price">${item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Menú Digital - Todos los derechos reservados</p>
      </footer>
    </div>
  );
};

export default App;
