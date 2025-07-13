/* eslint-disable react/prop-types */
import React from 'react';
import Product from './Product';
const Products = (props) => {
  const { products } = props;
  const productsItem = products.map((product) => <Product key={product.id} product={product} />);
  return (
    <>
      <section className="container">{productsItem}</section>
    </>
  );
};

export default Products;
