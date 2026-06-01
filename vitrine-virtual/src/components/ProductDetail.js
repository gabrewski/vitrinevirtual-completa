import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();
  
  const [product, setProduct] = useState(null); 
  
  const [cep, setCep] = useState("");
  const [cidade, setCidade] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:3001/api/produtos/${id}`)
      .then(resposta => resposta.json())
      .then(dados => setProduct(dados))
      .catch(erro => console.error("Erro ao buscar produto:", erro));
  }, [id]);

  const buscarCep = async () => {
    if (cep.length !== 8) {
      alert("Por favor, digite um CEP válido com 8 dígitos.");
      return;
    }
    setLoading(true); 
    setCidade("");
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();
      if (data.erro) {
        alert("CEP não encontrado.");
      } else {
        setCidade(data.localidade); 
      }
    } catch (error) {
      alert("Houve um erro ao buscar o CEP.");
    }
    setLoading(false);
  };

  if (!product) {
    return <h2 className="mt-5 text-center">Carregando produto...</h2>;
  }
  
  return (
    <div className="row mt-4" >
      <div className="col-md-6">
        <img src={product.imageUrl} alt={product.title} className="img-fluid mb-5" />
      </div>

      <div className="col-md-6">
        <h2>{product.title}</h2>
        <h4>{product.artist}</h4>
        <p className='data'><strong>Lançamento:</strong> {product.date}</p>
        <p className='preco'>R$ {product.price}</p>
        
        <hr className="my-4" />

        <h4 className='cidade'>Consultar cidade</h4>
        <div className="input-group mb-3" style={{ maxWidth: '300px' }}>
          <input 
            type="text" 
            className="form-control"
            placeholder="Digite seu CEP (8 dígitos)"
            value={cep}
            onChange={(e) => setCep(e.target.value)} 
          />
          <button 
            className="btn btn-primary" 
            type="button"
            onClick={buscarCep}
            disabled={loading}
          >
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </div>

        {cidade && (
          <p className="fs-5">
            <strong>Cidade:</strong> {cidade}
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductDetail;