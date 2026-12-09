# <img src="kinzo-icon.svg" alt="Ícone do Kinzo" width="64" height="64" align="absmiddle"> Kinzo Jump

[English](README.md) | **Português**

Uma aventura infinita de plataforma: ajude Kinzo, um cachorrinho ruivo, a correr pela trilha, desviar dos obstáculos e chegar cada vez mais longe.

## Como jogar

- Clique em **Começar aventura** ou pressione **Espaço**.
- Use as setas do teclado:
  - **←** diminui a velocidade.
  - **→** acelera — necessário para saltar as pedras grandes.
  - **↑** pula sobre as pedras e os corvos pousados.
  - **↓** faz Kinzo rastejar sob as mesas e desviar dos corvos rasantes.
- Pressione **Esc** ou **P** para pausar ou continuar.
- Escolha português ou inglês no seletor ao lado do botão de pausa; a preferência fica salva no navegador.

Também há controles táteis na tela para jogar em dispositivos móveis.

## Instalar e jogar offline

Em navegadores compatíveis, use **Instalar app** para adicionar o Kinzo Jump à tela inicial. Em dispositivos móveis, também é possível usar a opção de instalação ou “Adicionar à Tela de Início” do navegador. Depois de carregar uma vez com conexão, o jogo pode ser aberto e jogado offline.

## O que encontrar na trilha

- Montanhas e árvores em paralaxe, com o cenário escurecendo ao anoitecer.
- Pedras de vários tamanhos e mesas com gatos.
- Corvos que aparecem conforme a aventura avança: alguns mergulham; raramente, outros pousam na trilha e precisam ser pulados.
- Distância percorrida e recorde, salvos no navegador.

## Executar localmente

Não é necessário instalar dependências nem compilar o projeto. Abra `index.html` no navegador ou inicie um servidor estático na pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois, acesse <http://localhost:8000>.

## Tecnologias

- HTML, CSS e JavaScript sem frameworks.
- Ilustrações vetoriais SVG.
- As fontes DM Sans e Fredoka são carregadas do Google Fonts; sem conexão, o navegador usa fontes alternativas.

## Arquivos

- `index.html` — estrutura da página e cena SVG.
- `kinzo-icon.svg` — ícone circular do rosto do Kinzo, usado como logo e favicon.
- `style.css` — estilos e layout responsivo.
- `game.js` — controles, animações, obstáculos e regras do jogo.
- `manifest.webmanifest` e `service-worker.js` — instalação e suporte offline do PWA.
- `kinzo-icon-192.png` e `kinzo-icon-512.png` — ícones de instalação.
