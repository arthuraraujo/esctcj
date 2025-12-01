# Apresentação Escudo Tucuju - HTML Puro

Esta é a versão em HTML puro da apresentação Escudo Tucuju, convertida da versão React/TypeScript original.

## 📁 Arquivos

- `index.html` - Estrutura principal da apresentação
- `styles.css` - Estilos e design visual
- `slides.js` - Conteúdo dos 13 slides
- `app.js` - Lógica de navegação e controles

## 🚀 Como usar

### Método 1: Abrir diretamente
1. Abra o arquivo `index.html` em qualquer navegador moderno
2. A apresentação será carregada automaticamente

### Método 2: Servidor local (recomendado)
Se você tiver Python instalado:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Depois acesse: `http://localhost:8000`

### Método 3: Live Server (VS Code)
1. Instale a extensão "Live Server" no VS Code
2. Clique com botão direito em `index.html`
3. Selecione "Open with Live Server"

## ⌨️ Atalhos de Teclado

- **→** ou **Espaço** ou **Enter** - Próximo slide
- **←** - Slide anterior
- **F** - Alternar tela cheia
- **Home** - Primeiro slide
- **End** - Último slide
- **1-9** - Ir para slide específico (1 = Slide 1, 2 = Slide 2, etc.)

## 🖱️ Controles

- **Botões na tela**: Use os controles flutuantes na parte inferior
- **Clique no slide**: Avança para o próximo slide
- **Touch/Swipe** (mobile): Deslize para esquerda/direita

## 📱 Responsividade

A apresentação se adapta automaticamente ao tamanho da tela:
- Mantém proporção de 1280x720 (16:9)
- Escala automaticamente para caber na janela
- Funciona em desktop, tablet e mobile

## 🎨 Características

- **13 slides profissionais** com design moderno
- **Animações suaves** entre transições
- **Cores e tipografia** consistentes
- **Ícones Font Awesome** integrados
- **Gradientes e efeitos** visuais
- **Layout responsivo** com Tailwind CSS

## 📋 Estrutura dos Slides

1. Capa - Escudo Tucuju
2. O Problema
3. Nossa Solução
4. Inovação Tecnológica
5. Mercado Endereçável
6. Modelo de Negócio
7. Projeção Financeira
8. Concorrência
9. Impacto Socioambiental (ODS 9)
10. A Equipe
11. Uso dos Recursos
12. Roadmap 12 Meses
13. Contato Final

## 🔧 Personalizações

### Alterar cores
Edite as classes Tailwind no arquivo `slides.js` ou adicione CSS customizado no `styles.css`

### Adicionar/Remover slides
1. Adicione o HTML do slide no array `SLIDES_HTML` em `slides.js`
2. Atualize a constante `TOTAL_SLIDES` em `app.js`

### Mudar proporções
Altere os valores de `width` e `height` em:
- `styles.css` (seletor `#presentation-container`)
- `app.js` (variáveis `targetWidth` e `targetHeight`)

## 🌐 Navegadores Suportados

- ✅ Chrome/Edge (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ⚠️ Internet Explorer não suportado

## 📦 Dependências Externas (CDN)

- Tailwind CSS 3.x
- Font Awesome 6.4.0
- Google Fonts (Inter)

**Nota**: Todos os recursos são carregados via CDN, portanto é necessária conexão com internet.

## 🎯 Dicas de Apresentação

1. Use **tela cheia (F)** para melhor experiência
2. Teste a apresentação antes de apresentar
3. Prepare-se para falar sobre cada slide
4. Use os atalhos de teclado para navegação fluida
5. Tenha um backup offline (salve a página completa)

## 📄 Licença

Esta apresentação foi criada para o projeto Escudo Tucuju - Programa Centelha 3, Amapá 2025.

---

**Desenvolvido com ❤️ para proteger PMEs da Amazônia**
