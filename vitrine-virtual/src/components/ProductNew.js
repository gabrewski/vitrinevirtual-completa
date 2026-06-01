import React, { useState } from 'react';

function ProductNew() {
  const [titulo, setTitulo] = useState('');
  const [artista, setArtista] = useState('');
  const [preco, setPreco] = useState('');
  const [data, setData] = useState('');
  const [imagem, setImagem] = useState('');

  const processarImagem = (e) => {
    const arquivo = e.target.files[0];
    
    if (arquivo) {
      const leitor = new FileReader();
      
      leitor.onloadend = () => {
        setImagem(leitor.result);
      };
      
      leitor.readAsDataURL(arquivo);
    }
  };

  const salvarProduto = async (e) => {
    e.preventDefault();

    const novoProduto = {
      title: titulo,
      artist: artista,
      price: preco,
      date: data,
      imageUrl: imagem
    };

    const resposta = await fetch('http://localhost:3001/api/produtos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novoProduto)
    });

    if (resposta.ok) {
      alert('Produto cadastrado com sucesso!');
      
      setTitulo('');
      setArtista('');
      setPreco('');
      setData('');
      setImagem('');
      document.getElementById('inputImagem').value = '';
    } else {
      alert('Ops! Erro ao cadastrar novo produto.');
    }
  };

  return (
    <div className="container mt-4 mb-5">
      <h2>Adicionar novo produto</h2>
      <hr />
      <form onSubmit={salvarProduto} style={{ maxWidth: '600px' }}>
        
        <div className="mb-3">
          <label className="form-label">Nome do Álbum</label>
          <input type="text" className="form-control" value={titulo} onChange={e => setTitulo(e.target.value)} required />
        </div>
        
        <div className="mb-3">
          <label className="form-label">Banda ou Artista</label>
          <input type="text" className="form-control" value={artista} onChange={e => setArtista(e.target.value)} required />
        </div>
        
        <div className="mb-3">
          <label className="form-label">Preço</label>
          
          <div className="input-group">
            <span className="input-group-text">R$</span> 
            <input type="text" className="form-control" value={preco} onChange={e => setPreco(e.target.value)} required />
          </div>
          
        </div>
        
        <div className="mb-3">
          <label className="form-label">Ano de Lançamento</label>
          <input type="number" className="form-control" value={data} onChange={e => setData(e.target.value)} />
        </div>
        
        <div className="mb-3">
          <label className="form-label">Capa do Álbum (Upload de Imagem)</label>
          <input 
            type="file" 
            id="inputImagem"
            className="form-control" 
            accept="image/*" 
            onChange={processarImagem} 
            required 
          />
        </div>
        
        <button type="submit" className="btn btn-primary mt-auto">Salvar produto</button>
      </form>
    </div>
  );
}

export default ProductNew;