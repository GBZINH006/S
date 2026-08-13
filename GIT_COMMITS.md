# 🚀 Guia de Commits Git - SmartClass IoT

## ✅ Status Atual

O repositório Git foi inicializado e está pronto para uso!

```
📁 C:\Users\gabriel_s_dutra.EDU_FIESC.000\Downloads\SmartClass\SmartClass
```

---

## 📊 Commits Sugeridos (Organize seu histórico)

### Commit 1: Estrutura Base
```bash
git add index.html
git commit -m "feat: Adiciona estrutura HTML principal

- Layout responsivo com sidebar
- Header com usuário e notificações
- Cards de métricas
- Sistema de alertas"
```

### Commit 2: Design Premium
```bash
git add css/style.css
git commit -m "style: Implementa design profissional

- Glassmorphism avançado
- Gradientes dinâmicos
- Animações suaves
- 44KB de estilos premium"
```

### Commit 3: Sistema de Navegação
```bash
git add js/app.js
git commit -m "feat: Sistema SPA com 5 páginas

- Dashboard, Analytics, Automation
- Notifications, Settings
- PageManager class
- Validação de IP"
```

### Commit 4: Sistema de Notificações
```bash
git add js/dashboard.js
git commit -m "feat: Notificações em tempo real

- NotificationManager class
- Desktop Notifications API
- Badges dinâmicos
- LocalStorage persistente"
```

### Commit 5: Conexão ESP32
```bash
git add js/connection.js
git commit -m "feat: Conexão inteligente ESP32

- Modo simulação fallback
- Auto-retry (3x)
- Detecção de thresholds
- REST API HTTP"
```

### Commit 6: Código Arduino
```bash
git add ESP32_EXEMPLO.ino
git commit -m "feat: Código ESP32/Arduino completo

- Suporte DHT22, LDR, PIR
- Servidor HTTP porta 80
- Endpoints REST JSON
- CORS habilitado"
```

### Commit 7: Documentação
```bash
git add *.md *.txt
git commit -m "docs: Documentação completa

- 6 guias detalhados
- Diagramas ASCII
- Tutoriais passo a passo
- Troubleshooting"
```

### Commit 8: Configuração
```bash
git add .gitignore
git commit -m "chore: Adiciona .gitignore"
```

---

## 🏷️ Criando Tags de Versão

```bash
# Tag da versão 1.0.0
git tag -a v1.0.0 -m "SmartClass IoT v1.0.0 - Release Inicial

Sistema completo de monitoramento IoT
- 5 páginas funcionais
- Design premium
- Conexão ESP32
- Documentação completa"

# Ver todas as tags
git tag

# Ver detalhes de uma tag
git show v1.0.0
```

---

## 🌐 Publicar no GitHub

### Passo 1: Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. Nome: `smartclass-iot`
3. Descrição: `Sistema IoT de monitoramento para salas de aula inteligentes`
4. Público ou Privado (sua escolha)
5. **NÃO** marque "Initialize with README"
6. Clique em **Create repository**

### Passo 2: Conectar e Enviar

```bash
# Adiciona o repositório remoto
git remote add origin https://github.com/SEU_USUARIO/smartclass-iot.git

# Renomeia branch para main (padrão GitHub)
git branch -M main

# Envia os commits
git push -u origin main

# Envia as tags
git push --tags
```

### Passo 3: Verificar

Acesse: `https://github.com/SEU_USUARIO/smartclass-iot`

Você deve ver:
- ✅ Todos os arquivos
- ✅ Commits organizados
- ✅ Tag v1.0.0

---

## 📝 Boas Práticas de Commits

### Formato Padrão

```
tipo(escopo): descrição curta

Descrição detalhada (opcional)

Closes #issue (opcional)
```

### Tipos de Commit

- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `docs:` Documentação
- `style:` Formatação, CSS
- `refactor:` Refatoração de código
- `test:` Adiciona testes
- `chore:` Manutenção, config

### Exemplos Práticos

```bash
# Boa prática ✅
git commit -m "feat: adiciona sensor de CO2"
git commit -m "fix: corrige leitura do DHT22"
git commit -m "docs: atualiza guia de instalação"

# Evite ❌
git commit -m "update"
git commit -m "fix bug"
git commit -m "changes"
```

---

## 🔄 Comandos Git Úteis

### Ver Histórico

```bash
# Lista commits
git log

# Lista resumida
git log --oneline

# Com gráfico
git log --graph --oneline --all

# Últimos 5 commits
git log -5

# Por autor
git log --author="Gabriel"
```

### Desfazer Mudanças

```bash
# Desfaz último commit (mantém alterações)
git reset --soft HEAD~1

# Desfaz último commit (remove alterações)
git reset --hard HEAD~1

# Descarta mudanças não comitadas
git checkout -- arquivo.js

# Volta para commit específico
git checkout <hash-do-commit>
```

### Branches

```bash
# Criar branch
git branch feature/nova-funcionalidade

# Trocar de branch
git checkout feature/nova-funcionalidade

# Criar e trocar (atalho)
git checkout -b feature/nova-funcionalidade

# Listar branches
git branch -a

# Deletar branch
git branch -d feature/antiga
```

### Status e Diferenças

```bash
# Ver status
git status

# Ver diferenças
git diff

# Ver diferenças de arquivo específico
git diff index.html

# Ver diferenças entre commits
git diff HEAD~1 HEAD
```

---

## 📚 README.md Sugerido para GitHub

```markdown
# 🎓 SmartClass IoT

Sistema profissional de monitoramento e automação para salas de aula inteligentes usando ESP32.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![ESP32](https://img.shields.io/badge/ESP32-Compatible-orange)

## ✨ Funcionalidades

- 📊 **Dashboard em Tempo Real** - Métricas de temperatura, umidade, luz e presença
- 📈 **Analytics** - Estatísticas e histórico de dados
- 🤖 **Automação** - Controle inteligente de dispositivos
- 🔔 **Notificações** - Sistema de alertas em tempo real
- ⚙️ **Configurações** - Conexão flexível com ESP32

## 🎨 Design

- Glassmorphism premium
- Animações suaves
- Responsivo (mobile + desktop)
- 5 páginas navegáveis

## 🔧 Tecnologias

- HTML5 + CSS3 + JavaScript (Vanilla)
- ESP32 + Sensores (DHT22, LDR, PIR)
- REST API com JSON
- LocalStorage
- Desktop Notifications API

## 🚀 Como Usar

1. Clone o repositório
2. Abra `index.html` no navegador
3. Configure o IP do ESP32 em Configurações
4. Pronto!

## 📖 Documentação

Veja os guias completos:
- [INICIO_RAPIDO.txt](INICIO_RAPIDO.txt) - Setup em 5 minutos
- [CONEXAO_ESP32.md](CONEXAO_ESP32.md) - Guia técnico completo
- [COMO_CONFIGURAR_IP.txt](COMO_CONFIGURAR_IP.txt) - Tutorial de IP

## 🤝 Contribuindo

Pull requests são bem-vindos!

## 📄 Licença

MIT License - Projeto Educacional

## 👤 Autor

**Gabriel Dutra**
- Projeto: SmartClass IoT
- Ano: 2026
```

---

## 🎯 Checklist Final

Antes de publicar:

- [ ] Todos os commits feitos
- [ ] Tag v1.0.0 criada
- [ ] README.md criado
- [ ] .gitignore configurado
- [ ] Repositório GitHub criado
- [ ] Remote origin adicionado
- [ ] Push realizado com sucesso
- [ ] Tags enviadas
- [ ] Repositório acessível online

---

## 💡 Dicas Extras

### Proteger Branch Main

No GitHub, vá em:
Settings → Branches → Add rule
- Branch name: `main`
- ✅ Require pull request reviews
- ✅ Require status checks

### Adicionar GitHub Actions

Crie `.github/workflows/ci.yml` para CI/CD automático

### Issues e Projects

Use GitHub Issues para:
- Bugs encontrados
- Novas funcionalidades
- Melhorias

---

**✅ Seu projeto está pronto para o mundo! 🚀**

Compartilhe o link do repositório para que outros possam ver seu trabalho profissional!
