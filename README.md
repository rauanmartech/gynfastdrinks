# GYN Fast Drinks

Cardápio interativo em HTML, CSS e JavaScript. O site completo está em `dist/`, incluindo as imagens WebP e as fontes. Essa pasta deve entrar no Git.

## Prévia local

Abra `dist/index.html` no navegador ou execute, na raiz do projeto:

```sh
python -m http.server 8943 --directory dist
```

Com o servidor local em execução, acesse [http://localhost:8943](http://localhost:8943).

## GitHub

Crie um [repositório vazio](https://github.com/new), sem README, licença ou `.gitignore` gerados pelo GitHub. Na pasta `gyn-fast-drinks`, use a URL desse repositório no comando abaixo:

```sh
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

## Vercel

1. Em [New Project](https://vercel.com/new), importe o repositório do GitHub.
2. Use a raiz do repositório como **Root Directory**. O `vercel.json` configura **Other** como framework e `dist` como diretório de saída.
3. Clique em **Deploy**. O projeto usa os arquivos estáticos diretamente, com os comandos de instalação e build vazios.

O projeto dispensa variáveis de ambiente. Alterações enviadas à branch de produção configurada na Vercel geram novas publicações.
