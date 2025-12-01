# Exhaust Controller - Front-end Web

Um front-end web moderno e responsivo para controlar um exaustor via Arduino, desenvolvido com **Next.js**, **React 19** e **Tailwind CSS 4**.

## 🎯 Funcionalidades

- **Interface visual bonita**: Design moderno com tema escuro e gradientes
- **Botão de controle**: Ligar/desligar o exaustor com um clique
- **Ventilador SVG animado**: Visualização realista com rotação contínua quando ligado
- **Animação de desaceleração**: O ventilador desacelera suavemente ao desligar, simulando um cooler real
- **Indicador de status**: Badge mostrando o estado atual (LIGADO/DESLIGADO)
- **Design responsivo**: Funciona perfeitamente em mobile, tablet e desktop

## 📋 Pré-requisitos

- Node.js 22.13.0 ou superior
- npm ou pnpm

## 🚀 Instalação

1. **Clone o repositório ou extraia os arquivos:**
```bash
git clone <seu-repositorio>
cd exhaust_controller
```

2. **Instale as dependências:**
```bash
pnpm install
# ou
npm install
```

3. **Inicie o servidor de desenvolvimento:**
```bash
pnpm dev
# ou
npm run dev
```

4. **Acesse a aplicação:**
Abra seu navegador e acesse `http://localhost:3000`

## 📁 Estrutura do Projeto

```
exhaust_controller/
├── client/
│   ├── public/              # Arquivos estáticos
│   │   └── fan-animation.gif
│   ├── src/
│   │   ├── components/
│   │   │   ├── FanSpinner.tsx      # Componente SVG do ventilador
│   │   │   ├── ui/                 # Componentes shadcn/ui
│   │   │   └── ErrorBoundary.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx            # Página principal
│   │   │   └── NotFound.tsx
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx
│   │   ├── App.tsx                 # Roteamento principal
│   │   ├── main.tsx                # Ponto de entrada React
│   │   └── index.css               # Estilos globais com animações
│   ├── index.html
│   └── vite.config.ts
├── server/                  # Placeholder para compatibilidade
├── shared/                  # Placeholder para compatibilidade
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🎨 Componentes Principais

### FanSpinner
Componente SVG que renderiza um ventilador com 3 pás. Suporta dois estados de animação:
- **Rotação contínua** (`animate-spin-fast`): Quando o exaustor está ligado
- **Desaceleração suave** (`animate-spin-decelerate`): Quando o exaustor está desligando

```tsx
<FanSpinner isOn={isOn} isDecelerating={isDecelerating} size={128} />
```

### Home
Página principal com:
- Título e descrição
- Visualização do ventilador
- Indicador de status
- Botão de controle
- Informações de status em tempo real

## 🔧 Customização

### Cores
As cores podem ser customizadas em `client/src/index.css` usando variáveis CSS:
- Fundo: `--background`
- Texto: `--foreground`
- Cores de destaque: `--primary`, `--accent`

### Animações
As animações estão definidas em `client/src/index.css`:
- `spin-fast`: Rotação rápida (1.5s)
- `spin-decelerate`: Desaceleração suave (2s)

### Título da Aplicação
Modifique o título em `client/src/const.ts`:
```ts
export const APP_TITLE = "Seu Título Aqui";
```

## 🔌 Integração com Arduino

Para conectar com seu Arduino, você precisará:

1. **Criar uma API backend** que comunique com o Arduino
2. **Adicionar chamadas HTTP** no componente `Home.tsx`:

```tsx
const toggleExhaust = async () => {
  try {
    const response = await fetch('/api/exhaust/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: !isOn })
    });
    // Processar resposta
  } catch (error) {
    console.error('Erro ao controlar exaustor:', error);
  }
};
```

## 📦 Build para Produção

```bash
pnpm build
# ou
npm run build
```

Os arquivos otimizados estarão em `dist/`

## 🌐 Deploy

A aplicação pode ser facilmente deployada em:
- **Vercel** (recomendado para Next.js)
- **Netlify**
- **GitHub Pages**
- **Seu próprio servidor**

## 📝 Licença

Este projeto está disponível sob a licença MIT.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no repositório.

---

**Desenvolvido com ❤️ usando Next.js, React e Tailwind CSS**
