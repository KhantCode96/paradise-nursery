import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { addItem, formatPrice, selectCartCount, selectCartItems } from './CartSlice.jsx';

const plantPhotos = import.meta.glob('./assets/*.jpg', { eager: true, query: '?url', import: 'default' });

const catalog = [
  {
    name: 'Leafy houseplants',
    plants: [
      { id: 'spider-plant', name: 'Spider Plant', price: 1200, image: plantPhotos['./assets/spider-plant.jpg'], description: 'Arching, striped leaves with little offshoots that trail over the pot.' },
      { id: 'peace-lily', name: 'Peace Lily', price: 1800, image: plantPhotos['./assets/peace-lily.jpg'], description: 'Glossy leaves and white blooms for a spot with indirect light.' },
      { id: 'boston-fern', name: 'Boston Fern', price: 2000, image: plantPhotos['./assets/boston-fern.jpg'], description: 'Fine, cascading fronds that do well in a humid room.' },
      { id: 'rubber-plant', name: 'Rubber Plant', price: 1700, image: plantPhotos['./assets/rubber-plant.jpg'], description: 'Broad, glossy leaves on an upright stem. Give it bright, filtered light.' },
      { id: 'cast-iron-plant', name: 'Cast Iron Plant', price: 2000, image: plantPhotos['./assets/cast-iron-plant.jpg'], description: 'Long, deep-green leaves that tolerate a shadier corner.' },
      { id: 'aglaonema', name: 'Aglaonema', price: 2200, image: plantPhotos['./assets/aglaonema.jpg'], description: 'Patterned leaves that bring color to a room with filtered light.' },
    ],
  },
  {
    name: 'Plants for sunny windows',
    plants: [
      { id: 'snake-plant', name: 'Snake Plant', price: 1500, image: plantPhotos['./assets/snake-plant.jpg'], description: 'Tall, upright leaves. Let the soil dry before watering again.' },
      { id: 'aloe-vera', name: 'Aloe Vera', price: 1400, image: plantPhotos['./assets/aloe-vera.jpg'], description: 'A fleshy-leaved succulent for a bright window and a well-draining pot.' },
      { id: 'cactus', name: 'Potted Cactus', price: 1800, image: plantPhotos['./assets/cactus.jpg'], description: 'A compact cactus that needs plenty of sun and occasional watering.' },
      { id: 'lavender', name: 'Lavender', price: 2000, image: plantPhotos['./assets/lavender.jpg'], description: 'Fragrant purple flower spikes. Choose your sunniest window.' },
      { id: 'hyacinth', name: 'Hyacinth', price: 2200, image: plantPhotos['./assets/hyacinth.jpg'], description: 'A seasonal bulb with a dense cluster of fragrant flowers.' },
      { id: 'geranium', name: 'Geranium', price: 1600, image: plantPhotos['./assets/geranium.jpg'], description: 'Colorful flower clusters and rounded leaves for a bright sill.' },
    ],
  },
  {
    name: 'Windowsill herbs',
    plants: [
      { id: 'rosemary', name: 'Rosemary', price: 1500, image: plantPhotos['./assets/rosemary.jpg'], description: 'Needle-like leaves with a woodsy aroma for roasts and potatoes.' },
      { id: 'mint', name: 'Mint', price: 1200, image: plantPhotos['./assets/mint.jpg'], description: 'Fresh leaves for tea and garnishes. Give it a pot of its own.' },
      { id: 'lemon-balm', name: 'Lemon Balm', price: 1400, image: plantPhotos['./assets/lemon-balm.jpg'], description: 'Soft leaves that release a lemon scent when rubbed.' },
      { id: 'oregano', name: 'Oregano', price: 1000, image: plantPhotos['./assets/oregano.jpg'], description: 'A savory herb with small leaves for sauces and marinades.' },
      { id: 'holy-basil', name: 'Holy Basil', price: 900, image: plantPhotos['./assets/holy-basil.jpg'], description: 'Also called tulsi, this basil has aromatic leaves and likes a warm spot.' },
      { id: 'chamomile', name: 'Chamomile', price: 1300, image: plantPhotos['./assets/chamomile.jpg'], description: 'Small daisy-like flowers on fine stems. Keep it near a sunny window.' },
    ],
  },
];

export function ShopLayout() {
  const cartCount = useSelector(selectCartCount);

  return (
    <>
      <header className="shop-header">
        <div className="header-inner">
          <Link className="brand" to="/">Paradise Nursery</Link>
          <nav aria-label="Main navigation">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/plants">Plants</NavLink>
            <NavLink className="cart-link" to="/cart" aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}>
              <span className="cart-icon" aria-hidden="true">🛒</span>
              <span>Cart</span>
              <span className="cart-count" aria-hidden="true">{cartCount}</span>
            </NavLink>
          </nav>
        </div>
      </header>
      <Outlet />
    </>
  );
}

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  return (
    <main className="page-shell">
      <h1>Shop plants</h1>
      {catalog.map(({ name, plants }) => (
        <section className="catalog-section" key={name}>
          <h2>{name}</h2>
          <div className="product-grid">
            {plants.map((plant) => (
              <article className="product-card" key={plant.id}>
                <img src={plant.image} alt={plant.name} loading="lazy" />
                <div className="product-details">
                  <div className="product-heading">
                    <h3>{plant.name}</h3>
                    <span className="price">{formatPrice(plant.price)}</span>
                  </div>
                  <p>{plant.description}</p>
                  <button className="button" type="button" disabled={Boolean(cartItems[plant.id])} onClick={() => dispatch(addItem(plant))}>
                    {cartItems[plant.id] ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
