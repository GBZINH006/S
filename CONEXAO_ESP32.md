# 🔌 GUIA DE CONEXÃO ESP32 - SmartClass IoT

## 📦 Material Necessário

### Hardware:
- **ESP32** (qualquer modelo: DevKit, WROOM, etc)
- **Sensor DHT22** (ou DHT11) - Temperatura e Umidade
- **Sensor LDR** (fotoresistor) - Luminosidade
- **Sensor PIR HC-SR501** - Presença/Movimento
- **Resistor 10kΩ** (para o LDR)
- **Protoboard**
- **Cabos Jumper**

### Software:
- **Arduino IDE** (versão 1.8.19 ou superior)
- **Bibliotecas**: DHT sensor library, ESPAsyncWebServer

---

## 🔧 ESQUEMA DE LIGAÇÃO

### 1. DHT22 (Temperatura e Umidade)
```
DHT22 PIN 1 (VCC)  → ESP32 3.3V
DHT22 PIN 2 (DATA) → ESP32 GPIO 4
DHT22 PIN 3 (NC)   → Não conectar
DHT22 PIN 4 (GND)  → ESP32 GND

⚠️ IMPORTANTE: Adicione um resistor de 10kΩ entre VCC e DATA
```

### 2. LDR (Luminosidade)
```
LDR Terminal 1     → ESP32 3.3V
LDR Terminal 2     → ESP32 GPIO 34 (ADC1_CH6)
                   └→ Resistor 10kΩ → GND

Esquema (divisor de tensão):
    3.3V
     │
    LDR
     │
     ├─────→ GPIO 34
     │
   10kΩ
     │
    GND
```

### 3. PIR HC-SR501 (Presença)
```
PIR VCC  → ESP32 5V (ou VIN)
PIR OUT  → ESP32 GPIO 5
PIR GND  → ESP32 GND

⚠️ AJUSTES NO SENSOR PIR:
- Potenciômetro de sensibilidade: meio
- Potenciômetro de tempo: mínimo (3s)
- Jumper: modo H (trigger repetitivo)
```

### 4. Alimentação
```
ESP32 pode ser alimentado por:
- USB (5V via computador)
- Fonte externa 5V no pino VIN
- Bateria 3.7V LiPo (com regulador)
```

---

## 📊 DIAGRAMA VISUAL

```
         ESP32
    ┌─────────────┐
5V  │●            │
GND │●          ●│ 3.3V
    │             │
G5  │●←──PIR OUT  │
G4  │●←──DHT DATA │
    │             │
G34 │●←──LDR OUT  │
    │             │
GND │●            │
    └─────────────┘

LEGENDA:
● = Pino do ESP32
← = Sinal de entrada
```

---

## 💻 CÓDIGO ARDUINO

### 1. Instalar Bibliotecas na Arduino IDE

**Menu:** Sketch → Include Library → Manage Libraries

Instale as seguintes:
```
✓ DHT sensor library (by Adafruit)
✓ Adafruit Unified Sensor (dependência do DHT)
✓ ESPAsyncWebServer (opcional, para melhor performance)
```

**OU baixe pelo Git:**
```
DHT: https://github.com/adafruit/DHT-sensor-library
ESP Async: https://github.com/me-no-dev/ESPAsyncWebServer
```

### 2. Configurar a Arduino IDE para ESP32

**Adicionar suporte ESP32:**

1. Abra Arduino IDE
2. Vá em: **File → Preferences**
3. Em "Additional Board Manager URLs", adicione:
```
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```
4. Vá em: **Tools → Board → Boards Manager**
5. Procure por "ESP32" e instale **"esp32 by Espressif Systems"**
6. Após instalação, selecione sua placa em **Tools → Board → ESP32 Arduino → ESP32 Dev Module**

### 3. Código Completo (cole na Arduino IDE)

Veja o arquivo **ESP32_EXEMPLO.ino** na pasta do projeto!

**Principais alterações que você DEVE fazer:**

```cpp
// LINHA 14 e 15 - ALTERE PARA SUA REDE:
const char* ssid = "NOME_DA_SUA_WIFI";      // ← Seu WiFi aqui
const char* password = "SENHA_DA_SUA_WIFI"; // ← Sua senha aqui
```

### 4. Upload para o ESP32

1. **Conecte o ESP32** no computador via USB
2. **Selecione a porta**: Tools → Port → COM? (Windows) ou /dev/ttyUSB? (Linux)
3. **Configurações da placa**:
   - Board: "ESP32 Dev Module"
   - Upload Speed: 115200
   - Flash Frequency: 80MHz
   - Flash Mode: QIO
4. **Clique em Upload** (→) e aguarde
5. **Abra Serial Monitor** (Ctrl+Shift+M) com **115200 baud**
6. **Veja o IP aparecer!**

---

## 🌐 CONEXÃO COM O DASHBOARD

### Passo 1: Encontre o IP do ESP32

No **Serial Monitor** você verá algo assim:
```
=== SmartClass IoT - ESP32 ===
Conectando ao WiFi.......
✓ WiFi conectado!
Endereço IP: 192.168.1.105    ← ESTE É SEU IP!
```

### Passo 2: Teste no Navegador

Abra o navegador e digite:
```
http://192.168.1.105/
```

Você deve ver a página de status do ESP32!

### Passo 3: Configure no Dashboard

1. Abra o **index.html** do SmartClass
2. Clique em **Configurações** no menu lateral
3. Digite o IP: `192.168.1.105`
4. Deixe a porta em: `80`
5. Intervalo: `5` segundos
6. Clique em **Salvar Configurações**

**Pronto! O dashboard vai conectar automaticamente! 🎉**

---

## 🔍 TESTANDO OS ENDPOINTS

### Teste 1: Status
```
http://192.168.1.105/status
```

**Resposta esperada:**
```json
{
  "status": "ok",
  "device": "ESP32",
  "uptime": 123,
  "ip": "192.168.1.105",
  "rssi": -45
}
```

### Teste 2: Dados dos Sensores
```
http://192.168.1.105/data
```

**Resposta esperada:**
```json
{
  "temperature": 24.5,
  "humidity": 62,
  "light": 420,
  "presence": 28
}
```

---

## 🐛 SOLUÇÃO DE PROBLEMAS

### ❌ ESP32 não conecta no WiFi

**Possíveis causas:**
- SSID ou senha errados → Verifique maiúsculas/minúsculas
- WiFi 5GHz → ESP32 só funciona em 2.4GHz
- WiFi com caracteres especiais → Use aspas simples

**Solução:**
```cpp
// Teste de conexão
Serial.println(ssid);     // Confirme o nome
Serial.println(password); // Confirme a senha
```

### ❌ Dashboard não conecta ao ESP32

**Checklist:**
1. ✅ ESP32 e computador na **mesma rede WiFi**
2. ✅ IP correto configurado no dashboard
3. ✅ Firewall não está bloqueando
4. ✅ Teste o IP direto no navegador primeiro

**Dica:** Desative temporariamente o firewall para testar

### ❌ Sensores retornam NaN ou valores estranhos

**DHT22 retorna NaN:**
- Verifique a alimentação (3.3V ou 5V)
- Adicione resistor pull-up de 10kΩ entre VCC e DATA
- Aguarde 2 segundos após ligar para primeira leitura

**LDR sempre retorna 0 ou 4095:**
- Verifique o divisor de tensão
- Inverta a posição do LDR e resistor
- Use GPIO 34, 35, 36 ou 39 (ADC1)

**PIR não detecta movimento:**
- Ajuste os potenciômetros (sensibilidade e tempo)
- Aguarde 1 minuto para calibração inicial
- Verifique se está no modo H (jumper)

### ❌ Erro de compilação

**"DHT.h: No such file"**
→ Instale DHT sensor library

**"WebServer.h: No such file"**
→ Instale ESP32 boards via Board Manager

**"Sketch too big"**
→ Mude Flash Size para 4MB nas configurações da placa

---

## 📈 MELHORIAS E EXPANSÕES

### Adicionar mais sensores:

**Sensor de CO2 (MQ-135):**
```cpp
#define MQ135_PIN 35
int co2 = analogRead(MQ135_PIN);
```

**Sensor Ultrassônico (HC-SR04) para contagem real:**
```cpp
#define TRIG_PIN 12
#define ECHO_PIN 13
// Implementar lógica de contagem
```

**Display OLED para visualização local:**
```cpp
#include <Adafruit_SSD1306.h>
// Mostrar dados no display
```

### Adicionar controle de dispositivos:

**Relé para ligar/desligar luz:**
```cpp
#define RELAY_PIN 26

void handleControl() {
  if (server.arg("device") == "light") {
    bool state = server.arg("state") == "on";
    digitalWrite(RELAY_PIN, state);
  }
}
```

**Adicione no dashboard:**
```javascript
// Em js/connection.js
async controlDevice(device, state) {
  await fetch(`http://${this.esp32IP}/control?device=${device}&state=${state}`);
}
```

### Salvar histórico em SD Card:

```cpp
#include <SD.h>
File dataFile = SD.open("data.csv", FILE_WRITE);
dataFile.println(String(temperature) + "," + String(humidity));
dataFile.close();
```

---

## 📱 ACESSO REMOTO (Avançado)

### Opção 1: Port Forwarding no Roteador
1. Configure porta 80 para o IP do ESP32
2. Use seu IP público externo
3. ⚠️ **INSEGURO** - Use apenas para testes

### Opção 2: Cloudflare Tunnel (Recomendado)
1. Cadastre-se no Cloudflare (grátis)
2. Configure tunnel apontando para ESP32
3. Acesse via domínio seguro

### Opção 3: MQTT + Broker Online
1. Use HiveMQ ou Mosquitto
2. ESP32 publica dados via MQTT
3. Dashboard consome via WebSocket

---

## 📋 CHECKLIST FINAL

Antes de apresentar, verifique:

**Hardware:**
- [ ] Todas as conexões firmes
- [ ] LEDs do ESP32 acesos
- [ ] Sensores respondendo no Serial Monitor
- [ ] PIR calibrado (aguarde 1 min após ligar)

**Software:**
- [ ] Upload bem-sucedido (100%)
- [ ] WiFi conectado (veja IP no Serial)
- [ ] Endpoints respondendo no navegador
- [ ] Dashboard conectando sem erros

**Testes:**
- [ ] Temperatura muda ao esquentar o sensor
- [ ] Umidade responde (sopre o sensor)
- [ ] LDR detecta luz (cubra com a mão)
- [ ] PIR detecta movimento (acene na frente)

---

## 🎓 DICAS PARA APRESENTAÇÃO

1. **Demonstre ao vivo:**
   - Cubra o LDR → luminosidade cai
   - Sopre o DHT22 → umidade sobe
   - Acene no PIR → presença detectada

2. **Mostre os 3 níveis:**
   - **Hardware**: ESP32 e sensores
   - **Firmware**: Código Arduino no Serial Monitor
   - **Dashboard**: Interface funcionando em tempo real

3. **Explique a arquitetura:**
   ```
   Sensores → ESP32 → WiFi → HTTP → Dashboard
              (Lê)   (Envia)  (API)  (Exibe)
   ```

4. **Destaque a profissionalidade:**
   - Design premium e animado
   - Sistema de notificações
   - Múltiplas páginas
   - Dados em tempo real

---

## 💡 PROBLEMAS COMUNS E SOLUÇÕES

| Problema | Solução |
|----------|---------|
| ESP32 reinicia sozinho | Fonte fraca - use USB do PC ou fonte 5V/2A |
| WiFi cai toda hora | ESP32 longe do roteador - aproxime ou use antena externa |
| Dados não atualizam | Verifique intervalo nas configurações (mín 1s) |
| Sensores com ruído | Adicione capacitor 100nF entre VCC e GND |
| Dashboard lento | Diminua intervalo ou use cache de dados |

---

## 📞 SUPORTE E RECURSOS

### Documentação Oficial:
- **ESP32**: https://docs.espressif.com/projects/esp-idf/
- **DHT22**: https://www.adafruit.com/product/385
- **Arduino IDE**: https://www.arduino.cc/reference/

### Comunidades:
- **Reddit**: r/esp32
- **Arduino Forum**: https://forum.arduino.cc/
- **YouTube**: Procure por "ESP32 WebServer Tutorial"

---

**🎉 Pronto! Agora você tem um projeto IoT profissional e funcional!**

Qualquer dúvida, consulte este guia ou o código comentado em `ESP32_EXEMPLO.ino`
