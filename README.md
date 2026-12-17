# Burguer House

Site de página única com cardápio, promoções e pedidos encaminhados ao WhatsApp. O catálogo usa dados estáticos e a preferência de tema fica no navegador.

## Desenvolvimento

O repositório usa Bun para instalar as dependências do arquivo de lock.

```sh
bun install --frozen-lockfile
bun run dev
```

Com npm, use `npm install --no-package-lock` e `npm run dev`. As verificações do projeto são:

```sh
npm test
npm run lint
npx tsc --noEmit
npm run build
```

## Conteúdo e publicação

- Atualize o cardápio e as ofertas em `src/data/products.ts` e `src/data/promotions.ts`. A Terça do Burguer aparece apenas às terças, no horário de São Paulo.
- Configure o telefone, o endereço, os horários e as redes em `src/config/restaurant.ts`. O WhatsApp usa o mesmo número do telefone. O endereço é demonstrativo. Preencha `embedUrl` após verificar o endereço e informe URLs de perfis oficiais.
- As imagens ilustrativas em `public/images` foram geradas para a abertura, a cozinha, o cardápio e as campanhas. As fontes locais têm licenças em `public/fonts`.
- Após definir o domínio de publicação, configure uma URL absoluta para `og:image` na rota inicial, para compatibilidade com os serviços de compartilhamento.

O projeto continua disponível no [editor Lovable](https://lovable.dev/projects/d2261151-33ac-4149-8bea-c9bf30655ba6).
