import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ id, title, artist, price, imageUrl }) { 
  return (

    <div className="col-md-4 mb-4"> 
      <div className="card h-100">
       
        <img src={imageUrl} className="card-img-top" alt={title} />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{title}</h5>
          <p className="card-text" class='artista'>{artist}</p>
          <p className="card-text" class='preco'><strong>R$ {price}</strong></p>

          <Link 
            to={`/produto/${id}`}
            className="btn btn-primary mt-auto"
          >
            Ver Detalhes
          </Link>

        </div>
      </div>
    </div>
  );
}

export default ProductCard;