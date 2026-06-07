import React from 'react';
import Products from './components/Products';

const products = [
  {
    id: 1,
    title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: 109.95,
    description:
      'Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday',
    category: "men's clothing",
    image: 'https://m.media-amazon.com/images/I/A1yxKIAXUAL._SY695_.jpg',
    rating: {
      rate: 3.9,
      count: 120
    }
  },
  {
    id: 2,
    title: 'Mens Casual Premium Slim Fit T-Shirts ',
    price: 22.3,
    description:
      'Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.',
    category: "men's clothing",
    image: 'https://m.media-amazon.com/images/I/71bVVKxjgeL._AC_SX342_SY445_QL70_FMwebp_.jpg',
    rating: {
      rate: 4.1,
      count: 259
    }
  },
  {
    id: 3,
    title: 'Mens Cotton Jacket',
    price: 55.99,
    description:
      'great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.',
    category: "men's clothing",
    image: 'https://m.media-amazon.com/images/I/814WQYz6PwL._SX679_.jpg',
    rating: {
      rate: 4.7,
      count: 500
    }
  },
  {
    id: 4,
    title: 'Mens Casual Slim Fit',
    price: 15.99,
    description:
      'The color could be slightly different between on the screen and in practice. / Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.',
    category: "men's clothing",
    image:
      'data:image/jpeg;base64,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',
    rating: {
      rate: 2.1,
      count: 430
    }
  },
  {
    id: 5,
    title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
    price: 695,
    description:
      "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl. Wear facing inward to be bestowed with love and abundance, or outward for protection.",
    category: 'jewelery',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: {
      rate: 4.6,
      count: 400
    }
  },
  {
    id: 6,
    title: 'Solid Gold Petite Micropave ',
    price: 168,
    description:
      'Satisfaction Guaranteed. Return or exchange any order within 30 days.Designed and sold by Hafeez Center in the United States. Satisfaction Guaranteed. Return or exchange any order within 30 days.',
    category: 'jewelery',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: {
      rate: 3.9,
      count: 70
    }
  }
];
const App = () => {
  return (
    <div>
      <h1 className="title">BD Store</h1>
      <Products products={products} />
    </div>
  );
};

export default App;
