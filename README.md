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

A ordem importa. **Habilite o Pages antes do primeiro push** — se o
workflow subir antes, o environment `github-pages` ainda não existe e a
primeira execução falha sem dizer o porquê.

1. Crie o repositório vazio no GitHub
2. **Settings → Pages → Source: `GitHub Actions`**
   (não `Deploy from a branch` — os dois caminhos são excludentes,
   e com o branch selecionado o workflow roda e não publica nada)
3. Só então:

```bash
git init
git add .
git commit -m "máquina de verbos"
git branch -M main
git remote add origin git@github.com:USUARIO/maquina-de-verbos.git
git push -u origin main
```

Sai no ar em `https://USUARIO.github.io/maquina-de-verbos/`.

O deploy está em `.github/workflows/deploy.yml`. Ele roda a cada push na
`main` e também pelo botão da aba Actions.

### O passo de validação

Antes de publicar, o workflow roda:

```bash
node scripts/check-verbs.js
```

Se o `verbs.json` estiver quebrado, o deploy para e o site no ar continua
o antigo. O script barra: campo faltando, número errado de pessoas, grupo
inexistente, verbo repetido e lista fora de ordem alfabética. E avisa (sem
barrar) sobre `irr` provavelmente errado e tradução duplicada.

Rode na mão antes de commitar. Não precisa instalar nada — só Node.

Fora esse script, não há build, bundler nem dependência.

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
