# pokeWHO? 

Um divertido jogo de adivinhação nostálgico baseado no clássico "Quem é esse Pokémon?", construído com React e integrado à PokéAPI. Tente adivinhar o Pokémon correto antes que o tempo acabe e complete sua Pokédex de Kanto!

**[Jogue agora mesmo clicando aqui!](https://pokewho-rho.vercel.app)**

---

## Funcionalidades

* **Interface Nostálgica:** Design exclusivo simulando um console portátil estilo GAMEBOY, feito 100% com CSS (sem imagens de fundo).
* **Consumo de API Real:** Integração sincronizada com [PokéAPI](https://pokeapi.co/) para buscar dados e sprites de todos os 151 Pokémon originais.
* **Cronômetro Dinâmico:** Você tem 15 segundos para adivinhar! O tempo é gerenciado usando o ciclo de vida do React (`useEffect`).
* **Sistema de Streak e Pokédex:** O jogo rastreia sua sequência de acertos e salva os Pokémon capturados no `localStorage` do navegador.
* **Modal Interativo:** Visualize sua coleção de Pokémon capturados diretamente em um modal dinâmico.
* **Design Responsivo:** A interface se adapta perfeitamente a telas de celulares e desktops.

---

## Tecnologias Utilizadas

* **[React](https://reactjs.org/)** (Hooks: `useState`, `useEffect`, `useRef`, `useCallback`)
* **[Vite](https://vitejs.dev/)** (Ferramenta de build rápida)
* **CSS3** (Flexbox, Grid, Animações Keyframes, Media Queries)
* **JavaScript** (ES6+, Promises, Fetch API)

