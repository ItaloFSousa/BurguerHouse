# Burguer House

Site de página única para uma hamburgueria, com cardápio por categoria, promoções e botões que abrem uma conversa no WhatsApp com uma mensagem de pedido preenchida.

> **Este é apenas um site demonstrativo.** O endereço e o telefone são exemplos. O site não processa pedidos nem pagamentos.

![Imagem de abertura do site Burguer House, com um hambúrguer em destaque](public/images/hero.webp)

## Funcionalidades

- Cardápio com filtros por categoria, fotos, descrições e preços em reais.
- Promoções da casa, incluindo a Terça do Burguer, exibida às terças-feiras no fuso de São Paulo.
- Links de WhatsApp com mensagens que incluem o nome e o preço do item selecionado no cardápio.
- Layout responsivo e alternância entre temas claro e escuro, com a preferência salva no navegador.

## Tecnologias

React, TypeScript, TanStack Start, Vite e Tailwind CSS. Os testes usam Vitest.

## Como executar localmente

Clone o repositório e entre na pasta do projeto.

```sh
git clone https://github.com/ItaloFSousa/BurguerHouse.git
cd BurguerHouse
```

Com Node.js 22.12 ou superior e Bun instalados, use o arquivo de lock do projeto para instalar as dependências.

```sh
bun install --frozen-lockfile
bun run dev
```

Se você usa npm, execute `npm install --no-package-lock` e `npm run dev`. Abra no navegador o endereço exibido no terminal.

### Verificações

```sh
npm test
npm run lint
npx tsc --noEmit
npm run build
```

## Como personalizar

| Arquivo ou pasta                                       | O que editar                                                                                             |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| [`src/data/products.ts`](src/data/products.ts)         | Categorias, produtos e preços do cardápio.                                                               |
| [`src/data/promotions.ts`](src/data/promotions.ts)     | Ofertas e regra de exibição da Terça do Burguer.                                                         |
| [`src/config/restaurant.ts`](src/config/restaurant.ts) | Telefone, endereço, horários, mapa e redes sociais. O número do WhatsApp deriva do telefone configurado. |
| [`public/images/`](public/images/)                     | Imagens ilustrativas geradas para a abertura, a cozinha, o cardápio e as campanhas.                      |

Se adaptar o projeto para uma hamburgueria real, confirme os dados de contato e o endereço antes de configurar o mapa incorporado e os links para perfis oficiais. Depois de definir o domínio, use uma URL absoluta em `og:image` na [rota inicial](src/routes/index.tsx) para a prévia de compartilhamento.

As licenças das fontes ficam em [`public/fonts/`](public/fonts/). O projeto também está disponível no [editor Lovable](https://lovable.dev/projects/d2261151-33ac-4149-8bea-c9bf30655ba6).
