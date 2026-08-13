# 🔌 Guia de Integração - API da Placa

## 📡 Formato JSON da Sua Placa

O dashboard foi configurado para trabalhar com este formato exato:

```json
{
  "temperatura": 24.7,
  "umidade": 58.3,
  "sensacaoTermica": 24.9,
  "luminosidade": 126,
  "nivelLuz": "Escuro"
}
```

---

## ✅ Campos Suportados

### Obrigatórios:
- `temperatura` (float) - Temperatura em °C
- `umidade` (float) - Umidade relativa em %
- `luminosidade` (int) - Luminosidade em lux

### Opcionais:
- `sensacaoTermica` (float) - Sensação térmica em °C
- `nivelLuz` (string) - Descrição: "Claro", "Normal", "Escuro"
- `presenca` (int) - Número de pessoas detectadas

---

## 🔧 Como Configurar Sua Placa

### 1. Endpoint Necessário

Sua placa DEVE responder neste endpoint:

```
GET http://SEU_IP/data
```

**Exemplo:**
```
GET http://192.168.1.105/data
```

### 2. Headers CORS (Importante!)

Adicione estes headers na resposta HTTP:

```cpp
server.sendHeader("Access-Control-Allow-Origin", "*");
server.sendHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
server.sendHeader("Access-Control-Allow-Headers", "Content-Type");
```

### 3. Código ESP32/Arduino Exemplo

```cpp
#include <WiFi.h>
#include <WebServer.h>
#include <DHT.h>

// Configuração WiFi
const char* ssid = "SUA_REDE";
const char* password = "SUA_SENHA";

// Configuração DHT
#define DHT_PIN 4
#define DHT_TYPE DHT22
DHT dht(DHT_PIN, DHT_TYPE);

// Configuração LDR
#define LDR_PIN 34

WebServer server(80);

// Variáveis globais
float temperatura = 0;
float umidade = 0;
float sensacaoTermica = 0;
int luminosidade = 0;
String nivelLuz = "Normal";

void setup() {
  Serial.begin(115200);
  dht.begin();
  
  // Conecta WiFi
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println("\n✓ WiFi conectado!");
  Serial.print("IP: ");
  Serial.println(WiFi.localIP());
  
  // Configura rotas
  server.on("/data", HTTP_GET, handleData);
  server.on("/status", HTTP_GET, handleStatus);
  
  server.begin();
  Serial.println("✓ Servidor iniciado!");
}

void loop() {
  server.handleClient();
  
  // Atualiza sensores a cada 2 segundos
  static unsigned long lastUpdate = 0;
  if (millis() - lastUpdate > 2000) {
    readSensors();
    lastUpdate = millis();
  }
}

void readSensors() {
  // Lê DHT22
  temperatura = dht.readTemperature();
  umidade = dht.readHumidity();
  
  // Calcula sensação térmica
  if (!isnan(temperatura) && !isnan(umidade)) {
    sensacaoTermica = temperatura + (umidade / 100.0);
  }
  
  // Lê LDR
  int ldrValue = analogRead(LDR_PIN);
  luminosidade = map(ldrValue, 0, 4095, 0, 1000);
  
  // Define nível de luz
  if (luminosidade < 100) {
    nivelLuz = "Escuro";
  } else if (luminosidade < 500) {
    nivelLuz = "Normal";
  } else {
    nivelLuz = "Claro";
  }
  
  // Log
  Serial.printf("Temp: %.1f°C | Umid: %.1f%% | Luz: %d lux (%s)\n", 
                temperatura, umidade, luminosidade, nivelLuz.c_str());
}

void handleData() {
  // CORS Headers
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type");
  
  // Verifica se dados são válidos
  if (isnan(temperatura) || isnan(umidade)) {
    server.send(500, "application/json", 
                "{\"error\":\"Falha na leitura dos sensores\"}");
    return;
  }
  
  // Monta JSON no formato do dashboard
  String json = "{";
  json += "\"temperatura\":" + String(temperatura, 1) + ",";
  json += "\"umidade\":" + String(umidade, 1) + ",";
  json += "\"sensacaoTermica\":" + String(sensacaoTermica, 1) + ",";
  json += "\"luminosidade\":" + String(luminosidade) + ",";
  json += "\"nivelLuz\":\"" + nivelLuz + "\"";
  json += "}";
  
  server.send(200, "application/json", json);
  Serial.println("→ Dados enviados ao dashboard");
}

void handleStatus() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  
  String json = "{";
  json += "\"status\":\"ok\",";
  json += "\"device\":\"ESP32\",";
  json += "\"uptime\":" + String(millis() / 1000);
  json += "}";
  
  server.send(200, "application/json", json);
}
```

---

## 🧪 Testando a API

### Teste 1: No navegador

```
http://192.168.1.105/data
```

**Deve aparecer:**
```json
{
  "temperatura": 24.7,
  "umidade": 58.3,
  "sensacaoTermica": 24.9,
  "luminosidade": 126,
  "nivelLuz": "Escuro"
}
```

### Teste 2: Com curl (CMD/PowerShell)

```bash
curl http://192.168.1.105/data
```

### Teste 3: JavaScript Console

Abra o dashboard, pressione F12 e cole:

```javascript
fetch('http://192.168.1.105/data')
  .then(r => r.json())
  .then(d => console.log('Dados da placa:', d))
  .catch(e => console.error('Erro:', e))
```

---

## 🔄 Mapeamento de Campos

O dashboard faz conversão automática:

| Placa → | Dashboard |
|---------|-----------|
| `temperatura` | `temperature` |
| `umidade` | `humidity` |
| `luminosidade` | `light` |
| `presenca` | `presence` |

**Você pode usar ambos os formatos!** O código aceita:
- `temperatura` OU `temperature`
- `umidade` OU `humidity`
- `luminosidade` OU `light`

---

## 📊 Campos Extras Exibidos

### Sensação Térmica

Se sua placa enviar `sensacaoTermica`, ela será exibida no painel ambiental.

### Nível de Luz

Se enviar `nivelLuz` ("Claro", "Normal", "Escuro"), será mostrado como descrição.

---

## 🐛 Troubleshooting

### Problema: "Erro CORS"

**Solução:** Adicione headers CORS na placa:
```cpp
server.sendHeader("Access-Control-Allow-Origin", "*");
```

### Problema: "undefined" nos campos

**Solução:** Verifique o formato JSON:
- Use aspas duplas: `"temperatura"` ✅
- Não use aspas simples: `'temperatura'` ❌
- Não esqueça as vírgulas entre campos

### Problema: Dados não atualizam

**Soluções:**
1. Verifique se `/data` está respondendo
2. Veja o Serial Monitor da placa
3. Abra F12 → Console no navegador
4. Procure por erros em vermelho

---

## 📝 Exemplo de Resposta Completa

```json
{
  "temperatura": 24.7,
  "umidade": 58.3,
  "sensacaoTermica": 24.9,
  "luminosidade": 126,
  "nivelLuz": "Escuro",
  "presenca": 0
}
```

**Opcionais que você pode adicionar:**
- `co2` - Nível de CO2 (ppm)
- `barometro` - Pressão atmosférica (hPa)
- `altitude` - Altitude (m)
- `qualidadeAr` - "Boa", "Regular", "Ruim"

---

## 🚀 Passo a Passo Rápido

1. **Copie o código acima** para a Arduino IDE
2. **Altere WiFi**: linha 7 e 8
3. **Upload** para ESP32
4. **Veja o IP** no Serial Monitor (115200 baud)
5. **Teste no navegador**: `http://SEU_IP/data`
6. **Configure no dashboard**: Configurações → Digite IP → Salvar

---

## ✅ Checklist de Integração

- [ ] Placa responde em `/data`
- [ ] JSON está no formato correto
- [ ] CORS headers configurados
- [ ] IP testado no navegador
- [ ] IP configurado no dashboard
- [ ] Dashboard mostra "ESP32 Conectado"
- [ ] Dados atualizam em tempo real

---

## 💡 Dicas Profissionais

1. **Log detalhado**: Use `Serial.println()` para debug
2. **Validação**: Verifique NaN antes de enviar
3. **Timeout**: Configure timeout adequado (2-5s)
4. **Cache**: Evite requisições a cada milissegundo
5. **Reconexão**: Implemente auto-reconnect WiFi

---

## 🔗 Endpoints Recomendados

```
GET /data         - Dados dos sensores (JSON)
GET /status       - Status da placa (JSON)
POST /control     - Controlar dispositivos (futuro)
GET /             - Página HTML de status
```

---

**✅ Sua placa está pronta para se conectar ao dashboard!** 🎉

Configure o IP nas Configurações e aproveite! 🚀
