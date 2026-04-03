import React, { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [options, setOptions] = useState([]);
  const [isRevealed, setIsRevealed] = useState(false);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [message, setMessage] = useState("QUEM É ESSE?");
  const [status, setStatus] = useState('loading'); 
  const [isModalOpen, setIsModalOpen] = useState(false); // NOVO: Controle da janela
  
  const [pokedex, setPokedex] = useState(() => {
    const saved = localStorage.getItem('pokedex');
    return saved ? JSON.parse(saved) : [];
  });

  const startNewGame = useCallback(async () => {
    setStatus('loading');
    setIsRevealed(false);
    setMessage("QUEM É ESSE?");
    setPokemon(null);
    setTimeLeft(15);

    try {
      const correctId = Math.floor(Math.random() * 151) + 1;
      const ids = [correctId];
      while (ids.length < 4) {
        const rid = Math.floor(Math.random() * 151) + 1;
        if (!ids.includes(rid)) ids.push(rid);
      }

      const results = await Promise.all(ids.map(id => 
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(res => res.json())
      ));

      setPokemon(results[0]);
      setOptions(results.map(p => p.name).sort(() => Math.random() - 0.5));
      setStatus('playing');
    } catch (error) {
      console.error(error);
      setTimeout(startNewGame, 3000);
    }
  }, []);

  const handleResult = (guess) => {
    setStatus('result');
    setIsRevealed(true);

    if (pokemon && guess === pokemon.name) {
      setStreak(prev => prev + 1);
      setMessage("ACERTOU!");
      
      if (!pokedex.includes(pokemon.id)) {
        const newDex = [...pokedex, pokemon.id];
        setPokedex(newDex);
        localStorage.setItem('pokedex', JSON.stringify(newDex));
      }
    } else {
      setStreak(0);
      setMessage(guess === null ? "TEMPO ESGOTADO!" : "ERROU!");
    }
    setTimeout(startNewGame, 2000);
  };

  useEffect(() => {
    let timer;
    if (status === 'playing' && timeLeft > 0 && !isModalOpen) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (status === 'playing' && timeLeft === 0) {
      handleResult(null);
    }
    return () => clearInterval(timer);
  }, [status, timeLeft, pokemon, isModalOpen]); 

  useEffect(() => {
    startNewGame();
  }, [startNewGame]);

  return (
    <div className="world-container">
      {/* Nuvens multiplicadas */}
      <div className="cloud c1">☁️</div>
      <div className="cloud c2">☁️</div>
      <div className="cloud c3">☁️</div>
      <div className="cloud c4">☁️</div>
      <div className="grass-floor"></div>

      <div className="pokedex-case">
        <div className="top-info">
          <span>STREAK: {streak}</span>
          <span>🕒 {timeLeft}S</span>
        </div>

        <div className="screen-frame">
          <div className="screen-display">
            <p className="game-msg">{message}</p>
            <div className="pokemon-box">
              {status !== 'loading' && pokemon ? (
                <img 
                  src={pokemon.sprites.front_default} 
                  className={isRevealed ? "pkmn-sprite" : "pkmn-sprite silhouette"} 
                  alt="pkmn"
                />
              ) : (
                <div className="loader"></div>
              )}
            </div>
          </div>
        </div>

        <div className="buttons-area">
          {options.map(name => (
            <button 
              key={name} 
              className="option-btn"
              disabled={status !== 'playing' || isModalOpen}
              onClick={() => handleResult(name)}
            >
              {name.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="bottom-nav">
          <div className="nav-square">+</div>
          <div className="nav-square">+</div>
          <div className="nav-square">+</div>
          {/* Botão interativo que abre a Pokédex */}
          <button className="nav-square active" onClick={() => setIsModalOpen(true)}>
             {pokedex.length}
          </button>
        </div>
        
        <div className="author">g.dev/mrvaultstack</div>
      </div>

      {/* A JANELA DA POKÉDEX (Modal) */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setIsModalOpen(false)}>X</button>
            <h2 className="modal-title">SUA POKÉDEX</h2>
            <p className="modal-subtitle">Últimos capturados ({pokedex.length}/151):</p>
            
            <div className="dex-grid">
              {/* O reverse() faz os mais recentes aparecerem primeiro */}
              {[...pokedex].reverse().map(id => (
                <div key={id} className="dex-item">
                  <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`} alt={`PKMN ${id}`}/>
                  <span>#{id}</span>
                </div>
              ))}
              {pokedex.length === 0 && <p className="empty-dex">Nenhum Pokémon capturado ainda.</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;