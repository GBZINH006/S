# 🎓 SmartClass IoT Dashboard

Sistema profissional de monitoramento e automação para salas de aula inteligentes com ESP32.

## ✨ Funcionalidades

### 📊 Dashboard Completo
- **Métricas em tempo real**: Temperatura, Umidade, Luminosidade e Presença
- **Status ambiental**: Visualização do conforto térmico
- **Automações ativas**: Controle de iluminação, clima e ventilação
- **Alertas recentes**: Notificações sobre condições anormais

### 📈 Analytics
- Estatísticas e médias dos sensores
- Histórico de ocupação
- Consumo de energia
- Uptime do sistema

### 🤖 Automação
- Iluminação automática baseada em presença
- Controle inteligente de clima
- Ventilação por qualidade do ar
- Modo economia e modo noturno
- Alertas configuráveis

### 🔔 Notificações
- Sistema de alertas em tempo real
- Notificações do navegador (Desktop Notifications)
- Histórico completo de eventos
- Alertas de temperatura, umidade e luminosidade

### ⚙️ Configurações
- Conexão com ESP32 customizável
- Intervalo de atualização ajustável
- Preferências de notificações
- Modo simulação para testes

## 🚀 Como Usar

### 1. Abrir o Dashboard
Abra o arquivo `index.html` em um navegador moderno (Chrome, Firefox, Edge).

### 2. Modo Simulação (Padrão)
O sistema inicia em **modo simulação** com dados fictícios que mudam automaticamente. Perfeito para testar a interface!

### 3. Conectar ao ESP32

#### Passo 1: Configure seu ESP32
Certifique-se de que seu ESP32 está:
- Conectado à mesma rede Wi-Fi
- Executando um servidor HTTP na porta 80
- Retornando dados JSON nos endpoints corretos

#### Passo 2: Endpoints Necessários

**GET `/status`** - Status da conexão
```json
{
  "status": "ok",
  "device": "ESP32"
}
```

**GET `/data`** - Dados dos sensores
```json
{
  "temperature": 23.5,
  "humidity": 62,
  "light": 420,
  "presence": 28
}
```

#### Passo 3: Configurar no Dashboard
1. Navegue até **Configurações** no menu lateral
2. Digite o IP do seu ESP32 (ex: `192.168.1.100`)
3. Ajuste o intervalo de atualização (padrão: 5 segundos)
4. Clique em **Salvar Configurações**

O sistema tentará conectar automaticamente. Se falhar, voltará ao modo simulação.

## 🎨 Design Premium

### Características Visuais
- ✨ **Glassmorphism** - Efeitos de vidro modernos
- 🌈 **Gradientes dinâmicos** - Cores vibrantes e profissionais
- 💫 **Animações suaves** - Micro-interações refinadas
- 🎯 **Responsivo** - Funciona perfeitamente em mobile

### Paleta de Cores
- **Brand**: `#38bdf8` (Sky Blue)
- **Purple**: `#a78bfa` (Lavender)
- **Success**: `#34d399` (Emerald)
- **Warning**: `#fbbf24` (Amber)
- **Danger**: `#fb7185` (Rose)

## 📱 Navegação

### Menu Lateral
- 📊 **Dashboard** - Visão geral em tempo real
- 📈 **Analytics** - Estatísticas e histórico
- 🤖 **Automação** - Controle de regras automáticas
- 🔔 **Notificações** - Histórico de alertas
- ⚙️ **Configurações** - Ajustes do sistema

### Atalhos
- Clique no ícone de sino (topbar) para ver notificações
- Badge com número indica alertas não lidos
- Status do ESP32 sempre visível no rodapé da sidebar

## 🔧 Estrutura do Projeto

```
SmartClass/
├── index.html              # Página principal
├── css/
│   └── style.css          # Estilos profissionais
├── js/
│   ├── app.js             # Gerenciador de páginas
│   ├── dashboard.js       # Sistema de notificações
│   └── connection.js      # Conexão ESP32
└── README.md              # Esta documentação
```

## 🌐 Navegadores Suportados

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+

## 🔐 Permissões

O sistema pode solicitar permissão para:
- **Notificações**: Para alertas no desktop
- **LocalStorage**: Para salvar configurações

## 💡 Dicas

### Testar sem ESP32
O modo simulação gera dados realistas automaticamente. Use-o para:
- Testar a interface
- Demonstrar funcionalidades
- Desenvolver novas features

### Alertas Inteligentes
O sistema detecta automaticamente:
- 🔥 Temperatura acima de 26°C
- ❄️ Temperatura abaixo de 20°C
- 💧 Umidade acima de 70%
- 💡 Luminosidade baixa com presença

### Performance
- Dados atualizados a cada 5 segundos (configurável)
- Máximo de 50 notificações armazenadas
- Sistema otimizado para uso contínuo

## 🎯 Próximas Funcionalidades

- [ ] Gráficos interativos (Chart.js)
- [ ] Exportação de dados em CSV
- [ ] Histórico de 30 dias
- [ ] Múltiplos ESP32 simultaneamente
- [ ] Controle remoto de dispositivos
- [ ] Temas customizáveis

## 📄 Licença

Projeto educacional - SmartClass IoT © 2026

---

**Desenvolvido com** 💙 **para salas de aula do futuro!**
