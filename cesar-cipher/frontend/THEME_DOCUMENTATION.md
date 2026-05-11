# 🎨 Cipher Matrix - Documentação de Tema Cyberpunk/Hacker

## 📋 Visão Geral

O projeto Cipher Matrix foi reformulado com uma estética **Cyberpunk/Hacker** inspirada no efeito "digital rain" do Matrix e em interfaces de terminais de alta tecnologia.

---

## 🎭 Paleta de Cores

### Cores Primárias
| Nome | Valor Hex | Uso |
|------|-----------|-----|
| **Neon Green** | `#00ff41` | Cor primária, destaques, efeitos glow |
| **Cyber Blue** | `#00d9ff` | Cor secundária, bordas, inputs |
| **Midnight Black** | `#050812` | Background escuro |

### Cores Complementares
| Nome | Valor Hex | Uso |
|------|-----------|-----|
| **Neon Pink** | `#ff006e` | Estados de erro, botões especiais |
| **Neon Purple** | `#a000ff` | Acentos secundários |
| **Amber/Ouro** | `#ffaa00` | Avisos e força média |

### Cores de Background
| Nome | Valor Hex | Uso |
|------|-----------|-----|
| **BG Dark** | `#0a0e27` | Fundo primário |
| **BG Surface** | `#1a1f3a` | Cards e containers |
| **BG Surface Light** | `#252d4a` | Hover states, inputs |

### Cores de Texto
| Nome | Valor Hex | Uso |
|------|-----------|-----|
| **Text Primary** | `#e0f7ff` | Texto principal |
| **Text Secondary** | `#a8dadc` | Texto secundário |
| **Text Muted** | `#6b7280` | Texto desabilitado |

---

## 🔤 Tipografia

### Fontes
- **Monospace (Terminal)**: `"Roboto Mono"` - Para rótulos, código, destaque cyberpunk
- **UI Regular**: `"Space Grotesk"` - Para texto principal, formulários

### Estilos Recomendados
```css
/* Títulos (Cyberpunk) */
font-family: "Roboto Mono", monospace;
text-transform: uppercase;
letter-spacing: 1-2px;
color: #00ff41; /* ou #00d9ff */
text-shadow: 0 0 10px #00ff41;

/* Rótulos (Labels) */
font-size: 11px;
font-weight: 600;
text-transform: uppercase;
letter-spacing: 0.5px;
color: #00d9ff;
font-family: "Roboto Mono", monospace;

/* Inputs */
font-family: "Roboto Mono", monospace;
color: #00ff41;
caret-color: #00ff41;
```

---

## ✨ Efeitos e Animações

### Glow (Brilho Neon)
```css
/* Green Glow */
box-shadow: 0 0 20px rgba(0, 255, 65, 0.4);

/* Blue Glow */
box-shadow: 0 0 20px rgba(0, 217, 255, 0.4);

/* Pink Glow */
box-shadow: 0 0 20px rgba(255, 0, 110, 0.3);
```

### Animações Disponíveis
- `glowPulse` - Efeito de pulso de glow (2s)
- `cyberFlicker` - Efeito de cintilação cyberpunk
- `slideInFromTop` / `slideInFromBottom` - Animações de entrada suave
- `bounceIn` - Animação de entrada com bounce
- `neonBorder` - Animação de borda neon alternada

### Classes CSS Utilitárias
```css
/* Glow Effects */
.glow-green   /* Aplica glow verde */
.glow-blue    /* Aplica glow azul */

/* Animações */
.animate-pulse         /* Pulso contínuo */
.animate-flicker       /* Cintilação */
.animate-flow          /* Fluxo de dados */
.animate-in-top        /* Entrada do topo */
.animate-in-bottom     /* Entrada do fundo */
.animate-bounce-in     /* Entrada com bounce */
.neon-border           /* Borda neon animada */
```

---

## 🎯 Componentes Estilizados

### Botões
- **Cores**: Verde neon (`#00ff41`) por padrão
- **Efeito**: Glow ao passar mouse
- **Estilo**: Bordas finas (2px), cantos retos ou 4px de border-radius
- **Transição**: Suave (0.3s ease)

### Inputs
- **Border**: 2px solid `#00d9ff`
- **Background**: Gradient subtle (rgba(10, 14, 39, 0.8) para rgba(26, 31, 58, 0.6))
- **Text Color**: `#00ff41`
- **Focus**: Borda verde com glow

### Cards
- **Border**: 2px solid `#00d9ff`
- **Background**: Gradient (rgba(10, 14, 39, 0.8) para rgba(26, 31, 58, 0.6))
- **Shadow**: Glow azul com inset glow verde suave

---

## 🎬 Componente Digital Rain

O fundo dinâmico "Digital Rain" é um Canvas que simula a chuva de caracteres caindo do Matrix:
- **Opacidade**: 15% (não interfere com a leitura)
- **Caracteres**: Números, letras e kanjis
- **Cor**: Verde neon (`#00ff41`)
- **Velocidade**: Variável, cria efeito natural

**Arquivo**: `src/components/DigitalRain.jsx`

---

## 🎨 Guia de Uso por Página

### 📱 Login
- **Cores primárias**: Verde neon + Cyan azul
- **Efeito especial**: Glows animados nos cantos (topo esquerdo verde, fundo direito azul)
- **Animações**: Entrada suave, icone com rotação

### 📝 Register
- **Cores primárias**: Cyan + Verde neon
- **Força de Senha**: Cores progressivas (rosa → ouro → azul → verde)
- **Efeito especial**: Icone com borda animada piscante

### 🔒 Encrypt
- **Cor de destaque**: Verde neon (`#00ff41`)
- **Botão principal**: Gradient verde+azul com glow
- **Cards de resultado**: Borda verde neon

### 🔓 Decrypt
- **Cor de destaque**: Cyan azul (`#00d9ff`)
- **Botão principal**: Gradient azul+verde com glow
- **Cards de resultado**: Borda verde neon
- **Banner info**: Borda e texto azul

### 🧭 Navbar
- **Fundo**: Gradient com backdrop blur
- **Border inferior**: Double line azul neon
- **Logo**: Gradient com glow
- **Links ativos**: Verde neon com borda
- **Botão logout**: Borda/texto neon pink

---

## 🎯 Status Colors

```css
.success   → #00ff41 (Verde Neon)
.error     → #ff006e (Neon Pink)
.warning   → #ffaa00 (Amber)
.info      → #00d9ff (Cyber Blue)
```

---

## 💡 Dicas de Implementação

### Quando Usar Cada Cor
- **Verde (#00ff41)**: Ações principais, sucesso, confirmação
- **Azul (#00d9ff)**: Inputs, bordas, informações secundárias
- **Pink (#ff006e)**: Erros, ações destrutivas, perigo
- **Amber (#ffaa00)**: Avisos, força média

### Efeitos de Hover
```jsx
onMouseEnter={() => {
  element.style.boxShadow = "0 0 20px rgba(0, 255, 65, 0.5)";
  element.style.transform = "translateY(-2px)";
}}
```

### Transições Suaves
Todas as transições devem usar `all 0.3s ease`

---

## 📚 Variáveis CSS Disponíveis

No arquivo `index.css`, todas as cores estão disponíveis como variáveis CSS:

```css
:root {
  --neon-green: #00ff41;
  --cyber-blue: #00d9ff;
  --neon-pink: #ff006e;
  --neon-purple: #a000ff;
  /* ... mais variáveis */
}

/* Uso */
border-color: var(--neon-green);
color: var(--cyber-blue);
```

---

## 🔄 Digital Rain Setup

O componente DigitalRain deve estar presente no App.jsx:

```jsx
import DigitalRain from "./components/DigitalRain";

<BrowserRouter>
  <DigitalRain />
  {/* resto da aplicação */}
</BrowserRouter>
```

---

## 📱 Responsividade

- **Mobile**: Mesma paleta, ajustes de tamanho de fonte
- **Tablets**: Layout fluido, espaçamento aumentado
- **Desktop**: Layout completo com efeitos visuais máximos

---

## ✅ Checklist de Tema

- [x] Paleta de cores Cyberpunk definida
- [x] Tipografia monospace em labels e títulos
- [x] Efeitos de glow em botões e inputs
- [x] Animações de transição suaves
- [x] Componente Digital Rain implementado
- [x] Bordas finas com cantos retos
- [x] Grid background sutil
- [x] Scrollbar estilizada
- [x] Toast com cores cyberpunk
- [x] Todos os componentes atualizados

---

## 🎬 Próximas Melhorias (Opcional)

- [ ] Efeito de scan lines animado
- [ ] Mais variações de caracteres no Digital Rain
- [ ] Sons de digitação nos inputs (SE desejado)
- [ ] Tema escuro/claro toggle (FUTURA)
- [ ] Mais animações de micro-interações

---

**Tema desenvolvido com ❤️ em Cyberpunk**
