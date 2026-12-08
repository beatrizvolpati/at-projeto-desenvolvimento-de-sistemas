# Aura Beauty

Página de loja online de cosméticos (front-end apenas), com vitrine de produtos, carrinho, lista de desejos e um quiz que recomenda produtos para a rotina de cuidados com a pele.

## Funcionalidades

- **Vitrine de produtos** com filtro por categoria (Séruns, Elixires, Máscaras, Limpeza) e por propriedade (Luminosidade, Anti-idade, Hidratação)
- **Ordenação** por popularidade, preço e avaliação
- **Busca** com sugestões por nome ou ingrediente
- **Visualização rápida** do produto em janela modal
- **Carrinho** com controle de quantidade, cupom de desconto e barra de progresso para frete grátis
- **Lista de desejos**
- **Quiz de rotina** com 3 perguntas e recomendação de produtos
- **Newsletter** (Clube VIP)
- Layout responsivo (celular, tablet e desktop)

## Estrutura

```
aura-beauty/
├── index.html   # Estrutura da página
├── style.css    # Estilos próprios
├── config.js    # Cores e fontes da marca (Tailwind)
├── script.js    # Produtos e toda a lógica da página
└── README.md
```

## Como rodar

Não precisa instalar nada. Basta abrir o `index.html` no navegador.

> É necessário estar conectado à internet, porque o Tailwind, as fontes, os ícones e as imagens são carregados de fora.

## Tecnologias

- HTML, CSS e JavaScript puro
- [Tailwind CSS](https://tailwindcss.com) (via CDN)
- [Font Awesome 6](https://fontawesome.com) (ícones)
- [Google Fonts](https://fonts.google.com): Playfair Display e Inter
- Imagens do [Unsplash](https://unsplash.com)

## Personalização

- **Produtos:** edite a lista `products` no início do `script.js`.
- **Cores e fontes:** altere em `config.js`.
- **Valor do frete grátis:** procure por `threshold = 250` no `script.js`.
- **Cupom:** o cupom de teste é `AURA10` (10% de desconto), definido na função `applyCoupon` do `script.js`.

## Observações

Este projeto é apenas o front-end. O checkout é **simulado** (nenhum pagamento é feito), o cadastro na newsletter não é salvo em lugar nenhum, e o carrinho e a lista de desejos são apagados ao recarregar a página.

## Licença

© 2026 Aura Beauty. Todos os direitos reservados.
