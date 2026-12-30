# nuko-ff-kit

Kit de animação 2.5D em [Remotion](https://www.remotion.dev): recortes, câmera, cenários e efeitos. Desenhos originais, sem vínculo com nenhum jogo ou marca.

Só imagem. **Nunca envie para cá áudio, narração, roteiro, senha ou dado pessoal: este projeto é público.**

## Renderizar

Edite `pedido-render.json` e envie para a `main`:

    {"composition": "Partida", "frames": ""}

`frames` vazio faz o vídeo inteiro; `"0-89"` faz um trecho. São 15 partes ao mesmo tempo, juntadas no fim. O resultado (mp4 mudo e `log.txt`) sai no branch `renders/<composição>`.

## Criar um vídeo

Use o diretor (`src/videos/nuko-ff/filme.tsx`): a cena é descrita em dados, em segundos, e ele cuida de corrida, tiro, dano, queda, câmera lenta, tremida, letreiro e som. Modelo pronto: `Exemplo.tsx`.

© Todos os direitos reservados. O código está visível, mas não há licença de uso.
