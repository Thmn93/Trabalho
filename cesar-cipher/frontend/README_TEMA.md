# 🎨 Cipher Matrix - Frontend Cyberpunk Edition

## 🚀 Começar

### Instalação
```bash
cd frontend
npm install --legacy-peer-deps
npm run dev
```

---

## 📚 Documentação

### 📖 Arquivos de Documentação
1. **`MUDANCAS.md`** - Resumo completo de todas as alterações
2. **`THEME_DOCUMENTATION.md`** - Guia detalhado de cores, animações e uso
3. **`ThemeShowcase.jsx`** - Componente visual mostrando o tema (pode adicionar à App.jsx temporariamente)

---

## 🎨 Tema Cyberpunk/Hacker

### Paleta Principal
- **Neon Green** `#00ff41` - Cor primária
- **Cyber Blue** `#00d9ff` - Cor secundária  
- **Neon Pink** `#ff006e` - Erros/Avisos
- **Midnight Black** `#050812` - Background

### O Que Mudou?
✅ **Cores**: Purple → Neon Green/Cyber Blue
✅ **Fontes**: Adicionada tipografia monospace (Roboto Mono)
✅ **Efeitos**: Glow neon em botões e inputs
✅ **Animações**: Transições suaves, pulsos, cintilações
✅ **Digital Rain**: Novo componente Canvas com efeito Matrix
✅ **Componentes**: Todos atualizados com nova paleta

---

## 📂 Estrutura do Projeto

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── DigitalRain.jsx          ✨ NOVO - Background animado
│   │   ├── Navbar.jsx                ✓ Atualizado
│   │   ├── Toast.jsx                 ✓ Atualizado
│   │   ├── ProtectedRoute.jsx
│   │   └── ThemeShowcase.jsx         ✨ NOVO - Preview do tema
│   ├── pages/
│   │   ├── Login.jsx                 ✓ Atualizado
│   │   ├── Register.jsx              ✓ Atualizado
│   │   ├── Encrypt.jsx               ✓ Atualizado
│   │   └── Decrypt.jsx               ✓ Atualizado
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── api/
│   │   └── axios.js
│   ├── App.jsx                       ✓ Atualizado (DigitalRain)
│   ├── main.jsx
│   └── index.css                     ✓ REESCRITO com tema
├── index.html
├── MUDANCAS.md                       ✨ NOVO
├── THEME_DOCUMENTATION.md            ✨ NOVO
└── package.json
```

---

## 🎯 Páginas Principais

### 📱 Login (`/login`)
- Glows animados de fundo (verde + azul)
- Botão com gradient neon
- Inputs com borda azul, texto verde
- Efeito de entrada suave

### 📝 Register (`/register`)
- Design similar ao login
- Barra de força de senha colorida
- Validação visual com cores
- Animações de entrada

### 🔒 Encrypt (`/encrypt`)
- Header com gradient verde-azul
- Cards de resultado com borda verde
- Botões com efeito glow
- Display de hash monospace

### 🔓 Decrypt (`/decrypt`)
- Header com gradient azul-verde
- Banner de info azul neon
- Card de resultado verde
- Mensagens descriptografadas coloridas

### 🧭 Navbar
- Background gradient com blur
- Border azul double-line
- Links com indicador ativo verde
- Botão logout com cor pink

---

## 🎨 Como Usar as Cores

### Em Novos Componentes

**Botão Verde (Primário)**
```jsx
<button style={{
  border: "2px solid #00ff41",
  background: "linear-gradient(135deg, #00ff41, #00d9ff)",
  color: "#050812",
  boxShadow: "0 0 20px rgba(0, 255, 65, 0.5)",
}}>
  Clique Aqui
</button>
```

**Input Azul**
```jsx
<input style={{
  border: "2px solid #00d9ff",
  background: "linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.6))",
  color: "#00ff41",
  caretColor: "#00ff41",
}}/>
```

**Card com Glow**
```jsx
<div style={{
  border: "2px solid #00d9ff",
  background: "linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.6))",
  boxShadow: "0 0 30px rgba(0, 217, 255, 0.2)",
}}>
  Conteúdo
</div>
```

---

## ✨ Animações Disponíveis

### Classes CSS
```html
<!-- Glow effects -->
<div class="glow-green">Brilho verde</div>
<div class="glow-blue">Brilho azul</div>

<!-- Animações -->
<div class="animate-pulse">Pulso</div>
<div class="animate-in-top">Entrada do topo</div>
<div class="animate-bounce-in">Entrada com bounce</div>
<div class="neon-border">Borda animada</div>
```

### Variáveis CSS Disponíveis
```css
/* Cores */
var(--neon-green)        /* #00ff41 */
var(--cyber-blue)        /* #00d9ff */
var(--neon-pink)         /* #ff006e */
var(--bg-dark)           /* #0a0e27 */
var(--text-primary)      /* #e0f7ff */

/* Glows */
var(--glow-green)        /* Box-shadow verde */
var(--glow-blue)         /* Box-shadow azul */
var(--glow-pink)         /* Box-shadow pink */
```

---

## 🔄 Componentes Reutilizáveis

### DigitalRain (Background)
```jsx
import DigitalRain from "./components/DigitalRain";

<BrowserRouter>
  <DigitalRain />
  {/* resto da aplicação */}
</BrowserRouter>
```

### ThemeShowcase (Preview)
```jsx
import ThemeShowcase from "./components/ThemeShowcase";

// Adicione à App.jsx para visualizar
<ThemeShowcase />
```

---

## 🎬 Visual Demo

### Cores em Ação
| Elemento | Cor | Efeito |
|----------|-----|--------|
| Botão Principal | Verde Neon | Glow pulsante |
| Inputs | Azul Neon | Foco com glow |
| Bordas Cards | Azul Neon | Brilho suave |
| Sucesso | Verde Neon | ✓ |
| Erro | Pink Neon | ✗ |
| Aviso | Amber | ⚠ |

---

## 🚀 Próximos Passos

### Para Melhorias Futuras
1. **Testes**: Verificar todos os navegadores
2. **Mobile**: Testar responsividade
3. **Acessibilidade**: Adicionar modos alternativos
4. **Performance**: Otimizar DigitalRain se necessário
5. **Extensões**: 
   - [ ] Toggle tema claro/escuro
   - [ ] Mais efeitos de scan lines
   - [ ] Variações adicionais

---

## 📞 Suporte

Para dúvidas sobre o tema:
1. Consulte `THEME_DOCUMENTATION.md`
2. Verifique `MUDANCAS.md` para lista de alterações
3. Visualize `ThemeShowcase.jsx` para exemplos

---

## 🎨 Guia de Estilo

### Tipografia
- **Títulos**: Roboto Mono, uppercase, letter-spacing alto
- **Labels**: Roboto Mono 11px, uppercase
- **Texto**: Space Grotesk, regular weight

### Tamanhos
- **Bordas**: 2px (industrial)
- **Border-radius**: 4-8px (cantos retos)
- **Transição**: 0.3s ease (suave)
- **Font-weight**: 600-700 (destaque)

### Efeitos
- **Glow**: 0 0 20px rgba(cor, 0.4-0.5)
- **Hover**: Transform Y -2px + glow
- **Focus**: Border cor + glow + scale 1.02

---

## ✅ Checklist Final

- [x] Cores cyberpunk em todo o projeto
- [x] Tipografia monospace em destaque
- [x] Efeitos de glow em interativos
- [x] Digital Rain background
- [x] Animações suaves
- [x] CSS global completo
- [x] Componentes reutilizáveis
- [x] Toast com tema
- [x] Documentação completa

---

## 💡 Dicas Práticas

1. **Mantenha Consistência**: Use sempre a mesma paleta
2. **Teste Contraste**: Verifique legibilidade
3. **Use Glow Moderadamente**: Apenas em destaques
4. **Monitor Performance**: Digital Rain em devices antigos
5. **Extend Facilmente**: Cores em variáveis CSS

---

## 🎯 Status: ✅ COMPLETO

Seu frontend Cipher Matrix agora possui uma temática **Cyberpunk/Hacker** completa, moderna e visualmente atraente!

**Aproveite o novo look futurista!** 🚀🎨

---

*Tema desenvolvido com dedicação e ❤️*  
*Matrix está pronto para decodificar seus dados. 👁️*
