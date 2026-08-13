# 🚀 SmartClass IoT - Backend API

Backend REAL para o projeto SmartClass. Recebe dados da placa ESP32 e serve para o dashboard.

---

## 📋 PRÉ-REQUISITOS

- **Node.js** (v14 ou superior) - [Download](https://nodejs.org/)
- **NPM** (vem com Node.js)
- **Placa ESP32** com sensores DHT22 e LDR

---

## ⚡ INSTALAÇÃO RÁPIDA (5 MINUTOS)

### **Passo 1: Instalar Node.js**

1. Baixe: https://nodejs.org/
2. Instale com as opções padrão
3. Verifique instalação:
   ```bash
   node --version
   npm --version
   ```

### **Passo 2: Instalar Dependências**

No diretório `backend/`, execute:

```bash
npm install
```

Aguarde a instalação de `express` e `cors`.

### **Passo 3: Iniciar Backend**

```bash
npm start
```

Você verá:

```
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║           🚀 SMARTCLASS IoT API - BACKEND REAL 🚀            ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝

✓ API rodando em: http://localhost:3000
✓ Endpoint dados: http://localhost:3000/data
✓ Endpoint histórico: http://localhost:3000/historico
✓ Endpoint status: http://localhost:3000/status

📡 Aguardando dados da placa ESP32...
```

**PRONTO!** Backend está rodando! ✅

---

## 🔌 PROGRAMAR ESP32

### **Passo 1: Abrir Código**

1. Abra Arduino IDE
2. Abra: `backend/SmartClass_ESP32.ino`

### **Passo 2: Configurar**

**ALTERE AS LINHAS 11-15:**

```cpp
// WiFi
const char* ssid = "SEU_WIFI_AQUI";           // ← Cole seu WiFi
const char* password = "SUA_SENHA_AQUI";       // ← Cole sua senha

// API Backend
const char* apiURL = "http://192.168.1.100:3000/data";  // ← IP do seu PC
```

**Como descobrir IP do PC:**

Windows:
```bash
ipconfig
```
Procure por: `IPv4 Address: 192.168.1.XXX`

### **Passo 3: Upload**

1. Conecte ESP32 no USB
2. Tools → Board → ESP32 Dev Module
3. Tools → Port → Selecione a porta COM
4. Clique em **Upload** (→)
5. Aguarde "Upload completo"

### **Passo 4: Monitorar**

1. Abra Serial Monitor (Ctrl+Shift+M)
2. Configure: **115200 baud**
3. Você verá:

```
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║        🌡️  SMARTCLASS IoT - ESP32 SENSOR NODE 🌡️        ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝

✓ Sensor DHT22 inicializado
⏳ Conectando ao WiFi..... ✓
✓ WiFi conectado!
✓ IP local: 192.168.1.105
✓ API Backend: http://192.168.1.100:3000/data

═══════════════════════════════════════════════════════════
📡 Iniciando envio de dados...

📤 Enviando dados:
{"temperatura":24.7,"umidade":58.3,"sensacaoTermica":24.9,"luminosidade":126,"nivelLuz":"Escuro"}
✓ Dados enviados com sucesso!
```

---

## 🎨 CONFIGURAR DASHBOARD

### **Passo 1: Abrir Dashboard**

Abra: `index.html` no navegador

### **Passo 2: Configurar API**

1. Clique em **Configurações** (menu lateral)
2. Cole a URL:
   ```
   http://localhost:3000/data
   ```
3. Clique em **"Salvar e Conectar"**

### **Passo 3: Verificar**

Status deve mostrar: **"✅ API Conectada"**

Dados devem aparecer em **tempo real** a cada 5 segundos! 🎉

---

## 📡 ENDPOINTS DA API

### **GET /data**
Retorna dados atuais dos sensores

**Resposta:**
```json
{
  "temperatura": 24.7,
  "umidade": 58.3,
  "sensacaoTermica": 24.9,
  "luminosidade": 126,
  "nivelLuz": "Escuro",
  "timestamp": "2026-08-13T10:30:45.123Z"
}
```

### **POST /data**
Recebe dados da placa ESP32

**Requisição:**
```json
{
  "temperatura": 24.7,
  "umidade": 58.3,
  "sensacaoTermica": 24.9,
  "luminosidade": 126,
  "nivelLuz": "Escuro"
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Dados atualizados com sucesso"
}
```

### **GET /historico**
Retorna últimas 50 leituras (padrão)

**Parâmetros:**
- `limit` (opcional): número de registros (máx 100)

**Exemplo:**
```
GET /historico?limit=20
```

### **GET /status**
Status da API

**Resposta:**
```json
{
  "status": "online",
  "uptime": 3600,
  "lastUpdate": "2026-08-13T10:30:45.123Z"
}
```

---

## 🔧 HARDWARE NECESSÁRIO

### **Componentes:**

1. **ESP32** (qualquer modelo)
2. **DHT22** - Sensor de temperatura e umidade
3. **LDR** - Sensor de luminosidade (fotoresistor)
4. **Resistor 10kΩ** - Pull-down para LDR
5. **Resistor 4.7kΩ** - Pull-up para DHT22
6. **Cabos jumper**
7. **Protoboard**

### **Conexões:**

**DHT22:**
- VCC → 3.3V
- GND → GND
- DATA → GPIO 4 (com resistor 4.7kΩ para 3.3V)

**LDR:**
- Um lado → 3.3V
- Outro lado → GPIO 34 + Resistor 10kΩ para GND

---

## 🐛 PROBLEMAS COMUNS

### **❌ "Falha ao conectar WiFi"**

**Causas:**
- SSID ou senha errados
- WiFi 5GHz (ESP32 só aceita 2.4GHz)

**Solução:**
- Verifique credenciais
- Use rede 2.4GHz

---

### **❌ "Erro ao enviar dados"**

**Causas:**
- Backend não está rodando
- IP do PC está errado
- Firewall bloqueando

**Solução:**
```bash
# 1. Verifique se backend está rodando
npm start

# 2. Teste no navegador
http://localhost:3000/status

# 3. Desative firewall temporariamente
```

---

### **❌ "Failed to read DHT22"**

**Causas:**
- Sensor não conectado
- Pino errado
- Sensor queimado

**Solução:**
- Verifique conexões
- Troque o pino em `#define DHTPIN 4`
- Teste com outro sensor

---

### **❌ Dashboard mostra "API Desconectada"**

**Causas:**
- URL errada
- Backend parado
- CORS bloqueado

**Solução:**
1. Verifique URL no dashboard
2. Certifique-se que backend está rodando
3. Teste: `http://localhost:3000/data` no navegador

---

## 🚀 DEPLOY EM PRODUÇÃO

### **Opção 1: Heroku (Grátis)**

1. Crie conta: https://heroku.com
2. Instale Heroku CLI
3. No diretório `backend/`:
   ```bash
   heroku login
   heroku create smartclass-api
   git push heroku master
   ```
4. Anote a URL: `https://smartclass-api.herokuapp.com`
5. Altere no ESP32:
   ```cpp
   const char* apiURL = "https://smartclass-api.herokuapp.com/data";
   ```

### **Opção 2: Vercel (Grátis)**

1. Crie conta: https://vercel.com
2. Instale Vercel CLI:
   ```bash
   npm i -g vercel
   ```
3. No diretório `backend/`:
   ```bash
   vercel
   ```
4. Siga as instruções
5. Anote a URL

---

## 📊 MONITORAMENTO

### **Ver logs em tempo real:**

```bash
npm start
```

Você verá cada dado que chega:

```
✓ Dados recebidos: {
  temperatura: 24.7,
  umidade: 58.3,
  sensacaoTermica: 24.9,
  luminosidade: 126,
  nivelLuz: 'Escuro',
  timestamp: '2026-08-13T10:30:45.123Z'
}
```

---

## 🔐 SEGURANÇA (PRODUÇÃO)

Se for publicar online, adicione autenticação:

```javascript
// server.js
const API_KEY = 'sua-chave-secreta';

app.post('/data', (req, res) => {
  const authKey = req.headers['x-api-key'];
  
  if (authKey !== API_KEY) {
    return res.status(401).json({ error: 'Não autorizado' });
  }
  
  // ... resto do código
});
```

E no ESP32:

```cpp
http.addHeader("X-API-Key", "sua-chave-secreta");
```

---

## 📞 SUPORTE

Qualquer problema, verifique:

1. ✅ Node.js instalado?
2. ✅ Backend rodando (`npm start`)?
3. ✅ ESP32 conectado ao WiFi?
4. ✅ IP correto no código ESP32?
5. ✅ Dashboard configurado com URL correta?

---

**SmartClass IoT © 2026 - Backend Real**
