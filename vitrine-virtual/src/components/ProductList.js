import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

function ProductList() {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/produtos')
      .then(resposta => resposta.json())
      .then(dados => setProdutos(dados))
      .catch(erro => console.log("Erro ao buscar os produtos:", erro));
  }, []);

  return (
    <>
      <h2 className="text-center mb-4 mt-3">DESTAQUES</h2>

      <div className="row">
        {produtos.map(product => (
          <ProductCard 
            key={product._id} 
            id={product._id} 
            title={product.title}
            artist={product.artist}
            price={product.price}
            imageUrl={product.imageUrl}
            date={product.date}
          />
        ))}
      </div>
    </>
  );
}

export default ProductList;