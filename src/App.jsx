
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  Search,
  Plus,
  Trash2,
  TrendingUp,
  AlertTriangle,
  Menu,
  X
} from "lucide-react";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  // PRODUCTS
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("smartstock_products");

    if (savedProducts) {
      try {
        return JSON.parse(savedProducts);
      } catch {
        localStorage.removeItem("smartstock_products");
      }
    }

    return [
      {
        id: 1,
        name: "Rice 25kg",
        category: "Food",
        price: 450,
        stock: 45
      },
      {
        id: 2,
        name: "Cooking Oil 5L",
        category: "Food",
        price: 180,
        stock: 8
      },
      {
        id: 3,
        name: "Sugar 2kg",
        category: "Food",
        price: 65,
        stock: 120
      },
      {
        id: 4,
        name: "Washing Powder",
        category: "Cleaning",
        price: 95,
        stock: 5
      },
      {
        id: 5,
        name: "Milk 1L",
        category: "Dairy",
        price: 30,
        stock: 60
      }
    ];
  });

  // SALES
  const [sales, setSales] = useState([]);

  // NEW PRODUCT FORM
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    price: "",
    stock: ""
  });

  // SAVE PRODUCTS
  useEffect(() => {
    localStorage.setItem(
      "smartstock_products",
      JSON.stringify(products)
    );
  }, [products]);

  // MENU ITEMS
  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard
    },
    {
      name: "Products",
      icon: Package
    },
    {
      name: "Sales",
      icon: ShoppingCart
    },
    {
      name: "Reports",
      icon: BarChart3
    },
    {
      name: "Settings",
      icon: Settings
    }
  ];

  // ADD PRODUCT
  const addProduct = (e) => {
    e.preventDefault();

    if (
      !newProduct.name ||
      !newProduct.category ||
      newProduct.price === "" ||
      newProduct.stock === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (
      Number(newProduct.price) < 0 ||
      Number(newProduct.stock) < 0
    ) {
      alert("Price and stock cannot be negative.");
      return;
    }

    const product = {
      id: Date.now(),
      name: newProduct.name,
      category: newProduct.category,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock)
    };

    setProducts([...products, product]);

    setNewProduct({
      name: "",
      category: "",
      price: "",
      stock: ""
    });

    setShowForm(false);
  };

  // DELETE PRODUCT
  const deleteProduct = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      setProducts(products.filter(
        (product) => product.id !== id
      ));
    }
  };

  // UPDATE STOCK
  const updateStock = (id, amount) => {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === id
          ? {
              ...product,
              stock: Math.max(0, product.stock + amount)
            }
          : product
      )
    );
  };

  // RECORD SALE
  const recordSale = (productId, quantity) => {
    const amount = Number(quantity);

    const product = products.find(
      (item) => item.id === Number(productId)
    );

    if (!product) {
      alert("Product not found.");
      return;
    }

    if (!Number.isInteger(amount) || amount <= 0) {
      alert("Enter a valid quantity.");
      return;
    }

    if (amount > product.stock) {
      alert("Not enough stock available.");
      return;
    }

    const sale = {
      id: Date.now(),
      productName: product.name,
      quantity: amount,
      total: product.price * amount,
      date: new Date().toLocaleDateString()
    };

    setProducts((currentProducts) =>
      currentProducts.map((item) =>
        item.id === product.id
          ? { ...item, stock: item.stock - amount }
          : item
      )
    );

    setSales((currentSales) => [
      ...currentSales,
      sale
    ]);

    alert("Sale recorded successfully!");
  };

  // SEARCH PRODUCTS
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.category.toLowerCase().includes(search.toLowerCase())
  );

  // DASHBOARD VALUES
  const totalProducts = products.length;

  const totalUnits = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const lowStock = products.filter(
    (product) => product.stock <= 10
  );

  const totalSales = sales.reduce(
    (total, sale) => total + sale.total,
    0
  );

  // PAGE TITLE
  const pageTitle = activePage;

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="logo">
          <Package size={28} />
          <h2>SmartStock</h2>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={
                  activePage === item.name
                    ? "nav-item active"
                    : "nav-item"
                }
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <p>Inventory Management</p>
          <small>SmartStock System</small>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOP BAR */}
        <header className="topbar">

          <div>
            <h1>{pageTitle}</h1>
            <p>Welcome to your inventory dashboard.</p>
          </div>

          <div className="topbar-right">
            <div className="profile">
              <div className="profile-avatar">S</div>
              <span>Administrator</span>
            </div>
          </div>

        </header>

        {/* DASHBOARD PAGE */}
        {activePage === "Dashboard" && (
          <>

            <section className="stats-grid">

              <div className="stat-card">
                <div className="stat-icon blue">
                  <Package />
                </div>
                <p>Total Products</p>
                <h2>{totalProducts}</h2>
                <small>Products registered</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon green">
                  <TrendingUp />
                </div>
                <p>Total Stock Units</p>
                <h2>{totalUnits}</h2>
                <small>Units available</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon orange">
                  <AlertTriangle />
                </div>
                <p>Low Stock Items</p>
                <h2>{lowStock.length}</h2>
                <small>Products need attention</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon purple">
                  <ShoppingCart />
                </div>
                <p>Total Sales</p>
                <h2>K{totalSales.toLocaleString()}</h2>
                <small>{sales.length} sales recorded</small>
              </div>

            </section>

            <section className="content-grid">

              <div className="panel">
                <div className="panel-heading">
                  <h3>Low Stock Alerts</h3>
                  <AlertTriangle size={20} />
                </div>

                {lowStock.length === 0 ? (
                  <p>No low stock products.</p>
                ) : (
                  lowStock.map((product) => (
                    <div
                      className="alert-item"
                      key={product.id}
                    >
                      <div>
                        <strong>{product.name}</strong>
                        <p>{product.category}</p>
                      </div>

                      <span className="low-stock">
                        {product.stock} left
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <h3>Inventory Summary</h3>
                  <BarChart3 size={20} />
                </div>

                <div className="summary-item">
                  <span>Total Products</span>
                  <strong>{totalProducts}</strong>
                </div>

                <div className="summary-item">
                  <span>Available Units</span>
                  <strong>{totalUnits}</strong>
                </div>

                <div className="summary-item">
                  <span>Low Stock Items</span>
                  <strong>{lowStock.length}</strong>
                </div>

                <div className="summary-item">
                  <span>Recorded Sales</span>
                  <strong>{sales.length}</strong>
                </div>
              </div>

            </section>

            <section className="panel table-panel">

              <div className="panel-heading">
                <h3>Recent Products</h3>

                <button
                  className="primary-btn"
                  onClick={() => {
                    setActivePage("Products");
                    setShowForm(true);
                  }}
                >
                  <Plus size={18} />
                  Add Product
                </button>
              </div>

              <ProductTable
                products={filteredProducts.slice(0, 5)}
                updateStock={updateStock}
                deleteProduct={deleteProduct}
              />

            </section>

          </>
        )}

        {/* PRODUCTS PAGE */}
        {activePage === "Products" && (
          <section className="panel table-panel">

            <div className="panel-heading">
              <h3>Product Inventory</h3>

              <button
                className="primary-btn"
                onClick={() => setShowForm(!showForm)}
              >
                <Plus size={18} />
                Add Product
              </button>
            </div>

            {showForm && (
              <form
                className="product-form"
                onSubmit={addProduct}
              >

                <input
                  type="text"
                  placeholder="Product name"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      name: e.target.value
                    })
                  }
                />

                <input
                  type="text"
                  placeholder="Category"
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      category: e.target.value
                    })
                  }
                />

                <input
                  type="number"
                  placeholder="Price"
                  min="0"
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      price: e.target.value
                    })
                  }
                />

                <input
                  type="number"
                  placeholder="Stock quantity"
                  min="0"
                  value={newProduct.stock}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      stock: e.target.value
                    })
                  }
                />

                <button className="primary-btn" type="submit">
                  Save Product
                </button>

              </form>
            )}

            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <ProductTable
              products={filteredProducts}
              updateStock={updateStock}
              deleteProduct={deleteProduct}
            />

          </section>
        )}

        {/* SALES PAGE */}
        {activePage === "Sales" && (
          <SalesPage
            products={products}
            sales={sales}
            recordSale={recordSale}
          />
        )}

        {/* REPORTS PAGE */}
        {activePage === "Reports" && (
          <section className="panel">
            <h3>Sales Reports</h3>

            <div className="summary-item">
              <span>Total Sales Revenue</span>
              <strong>K{totalSales.toLocaleString()}</strong>
            </div>

            <div className="summary-item">
              <span>Number of Sales</span>
              <strong>{sales.length}</strong>
            </div>

            <div className="summary-item">
              <span>Products in Inventory</span>
              <strong>{totalProducts}</strong>
            </div>

            <h3 className="report-subheading">Sales History</h3>

            {sales.length === 0 ? (
              <p>No sales have been recorded yet.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Quantity</th>
                      <th>Total</th>
                      <th>Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {sales.map((sale) => (
                      <tr key={sale.id}>
                        <td>{sale.productName}</td>
                        <td>{sale.quantity}</td>
                        <td>K{sale.total}</td>
                        <td>{sale.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </section>
        )}

        {/* SETTINGS PAGE */}
        {activePage === "Settings" && (
          <section className="panel">
            <h3>Settings</h3>
            <p>SmartStock Inventory Management System</p>
            <p>Version 1.0</p>
            <p>Currency: Zambian Kwacha (ZMW)</p>
          </section>
        )}

      </main>
    </div>
  );
}

// PRODUCT TABLE COMPONENT
function ProductTable({
  products,
  updateStock,
  deleteProduct
}) {
  return (
    <div className="table-wrapper">

      <table>
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="6">No products found.</td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>K{product.price}</td>

                <td>
                  <div className="stock-controls">
                    <button
                      onClick={() =>
                        updateStock(product.id, -1)
                      }
                      disabled={product.stock === 0}
                    >
                      -
                    </button>

                    <strong>{product.stock}</strong>

                    <button
                      onClick={() =>
                        updateStock(product.id, 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </td>

                <td>
                  <span
                    className={
                      product.stock <= 10
                        ? "status-badge low"
                        : "status-badge good"
                    }
                  >
                    {product.stock <= 10
                      ? "Low Stock"
                      : "In Stock"}
                  </span>
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteProduct(product.id)
                    }
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
}

// SALES PAGE COMPONENT
function SalesPage({ products, sales, recordSale }) {
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  const selected = products.find(
    (product) => product.id === Number(selectedProduct)
  );

  const handleSale = (e) => {
    e.preventDefault();

    recordSale(selectedProduct, quantity);

    setQuantity(1);
  };

  return (
    <section className="panel">

      <h3>Record a Sale</h3>

      <form className="product-form" onSubmit={handleSale}>

        <select
          value={selectedProduct}
          onChange={(e) => setSelectedProduct(e.target.value)}
          required
        >
          <option value="">Select a product</option>

          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name} - {product.stock} available
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />

        <button
          className="primary-btn"
          type="submit"
          disabled={!selected || selected.stock === 0}
        >
          Record Sale
        </button>

      </form>

      {selected && (
        <p>
          Estimated total: K
          {(selected.price * Number(quantity)).toLocaleString()}
        </p>
      )}

      <h3 className="report-subheading">Recent Sales</h3>

      {sales.length === 0 ? (
        <p>No sales recorded yet.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {[...sales].reverse().map((sale) => (
                <tr key={sale.id}>
                  <td>{sale.productName}</td>
                  <td>{sale.quantity}</td>
                  <td>K{sale.total}</td>
                  <td>{sale.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </section>
  );
}

export default App;
