# Máquina de Verbos

Monta frases em inglês peça por peça e mostra qual peça obriga a próxima a mudar de forma.
170 verbos, 10 construções, 5 pessoas, afirmativa / negativa / pergunta, com e sem contração.

## Arquivos

    index.html    estrutura da página
    styles.css    aparência, tema claro e escuro
    app.js        toda a lógica
    verbs.json    os 170 verbos — dados separados do código

Para adicionar um verbo, mexa só no `verbs.json`.

## Formato de cada verbo

```json
{
  "en":   ["work","works","working","worked","worked"],
  "irr":  0,
  "g":    "dia",
  "pt":   ["trabalhar","trabalhando","trabalhado"],
  "pres": ["trabalho","trabalha","trabalha","trabalhamos","trabalham"],
  "past": ["trabalhei","trabalhou","trabalhou","trabalhamos","trabalharam"]
}
```

| campo  | o que é |
|--------|---------|
| `en`   | base, +s, -ing, passado, forma acabada |
| `irr`  | 1 se o passado foge do -ed |
| `g`    | grupo: `base` `dia` `fala` `mov` `ti` `acad` |
| `pt`   | infinitivo, gerúndio, particípio |
| `pres` | presente: eu, você, ele, nós, eles |
| `past` | passado: eu, você, ele, nós, eles |

A fonética das formas `+s` e `-ed` é calculada por regra no `app.js`.
Verbo irregular precisa das formas soltas no mapa `PHON`, dentro do `app.js`.

## Rodar localmente

O `index.html` lê o `verbs.json` por `fetch`, e o navegador bloqueia isso
quando o arquivo é aberto direto do disco. Suba um servidor na pasta:

```bash
python3 -m http.server 8000
```

E abra `http://localhost:8000`.

## GitHub Pages

```bash
git init
git add .
git commit -m "máquina de verbos"
git branch -M main
git remote add origin git@github.com:USUARIO/maquina-de-verbos.git
git push -u origin main
```

Depois, em **Settings → Pages**: source `Deploy from a branch`,
branch `main`, pasta `/ (root)`. Sai no ar em
`https://USUARIO.github.io/maquina-de-verbos/`.

Não precisa de build, bundler nem dependência. É HTML, CSS e um JS.

## O que precisa de internet

| recurso | precisa de rede? |
|---|---|
| montar frases, tradução, fonética | não |
| voz que lê as frases | não — é a voz do sistema |
| histórico e marcas de atenção | não — fica no navegador |
| **treino de pronúncia** | **sim, e precisa de HTTPS** |

O reconhecimento de voz do Chrome manda o áudio para o servidor dele.
Por isso a aba Pronúncia só funciona no GitHub Pages (que é HTTPS)
ou em `localhost`, e não em arquivo aberto do disco.

## Histórico

Fica em `localStorage`, chave `maquina-de-verbos:v1`. Nunca sai do navegador.
Um verbo entra em **Atenção** sozinho depois de 2 erros no treino, e dá para
marcar e desmarcar na mão. A aba Histórico apaga tudo ou só as marcas.

