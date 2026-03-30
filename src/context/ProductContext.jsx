import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCategory, getProduct } from '../services';

const ProductContext = createContext();

export const useProductContext = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [categoryData, setCategoryData] = useState();
  const [productData, setProductData] = useState();

  useEffect(() => {
    getCategory().then(setCategoryData);
    getProduct().then(setProductData);
  }, []);

  const updateProductLike = (productId, isLiked) => {
    setProductData(prev =>
      prev?.map(product =>
        product.id === productId ? { ...product, is_liked: isLiked } : product
      )
    );
  };

  return (
    <ProductContext.Provider value={{
      categoryData,
      productData,
      updateProductLike
    }}>
      {children}
    </ProductContext.Provider>
  );
};