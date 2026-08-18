# 🔌 SmartClass IoT - Guia Arduino UNO

Como usar Arduino UNO (sem WiFi) com o SmartClass Dashboard

---

## ⚡ INSTALAÇÃO RÁPIDA (5 MINUTOS)

### **PASSO 1: Instalar Python**

1. Baixe Python: https://www.python.org/downloads/
2. **IMPORTANTE**: Marque "Add Python to PATH" na instalação
3. Instale com opções padrão
4. Verifique:
   ```bash
   python --version
   ```

### **PASSO 2: Instalar Bibliotecas Python**

Abra PowerShell ou CMD nesta pasta (`backend/`) e execute:

```bash
pip install pyserial requests
```

Aguarde instalação concluir.

### **PASSO 3: Programar Arduino UNO**

1. **Abra Arduino IDE**
2. **Abra:** `backend/SmartClass_ArduinoUNO.ino`
3. **Instale biblioteca DHT:**
   - Tools → Manage Libraries
   - Busque: "DHT sensor library by Adafruit"
   - Clique Install
   - Também instale: "Adafruit Unified Sensor"
4. **Conecte Arduino** no USB
5. **Selecione placa:**
   - Tools → Board → Arduino UNO
6. **Selecione porta:**
   - Tools → Port → COMx (anote o número!)
7. **Upload:**
   - Clique no botão → (Upload)
   - Aguarde "Upload completo"

### **PASSO 4: Descobrir Porta COM**

No Arduino IDE:
- Tools → Port
- Veja qual está selecionada (ex: **COM3**)

Anote este número!

### **PASSO 5: Configurar Ponte Python**

1. **Abra:** `backend/arduino_bridge.py`
2. **Altere linha 21:**
   ```python
   PORTA_SERIAL = 'COM3'  # ← Cole sua porta aqui (COM3, COM4, etc)
   ```
3. **Salve o arquivo**

### **PASSO 6: Iniciar Sistema**

**Terminal 1 - Backend API:**
```bash
cd backend
npm start
```

**Terminal 2 - Ponte Arduino:**
```bash
cd backend
python arduino_bridge.py
```

Você verá:
```
╔══════════════════════════════════════════════════════════════╗
║        🔌 ARDUINO UNO → API BRIDGE (PONTE USB → WiFi)       ║
╚══════════════════════════════════════════════════════════════╝

✓ Conectado em COM3 @ 115200 baud
✓ Bridge iniciado!
✓ Aguardando dados do Arduino...

📤 Dados recebidos do Arduino:
   Temperatura: 24.7°C
   Umidade: 58.3%
   Luminosidade: 126 lux
✓ Dados enviados para API!
```

**Terminal 3 - Dashboard (opcional):**
```bash
start index.html
```

---

## 🔌 HARDWARE - CONEXÕES

### **DHT22 (Temperatura/Umidade)**
```
DHT22 VCC  → Arduino 5V
DHT22 GND  → Arduino GND
DHT22 DATA → Arduino D4 (com resistor 4.7kΩ para 5V)
```

### **LDR (Luminosidade)**
```
LDR lado 1 → Arduino 5V
LDR lado 2 → Arduino A0 + Resistor 10kΩ para GND
```

### **Diagrama:**
```
        Arduino UNO
        ┌─────────┐
    5V  │●        │
   GND  │●        │
        │         │
    D4  │●        │  ← DHT22 DATA
        │         │
    A0  │●        │  ← LDR
        │         │
   USB  │  [USB]  │  ← Conecta no PC
        └─────────┘
```

---

## 🐛 PROBLEMAS COMUNS

### **❌ "Porta COM não encontrada"**

**Causa:** Driver USB não instalado

**Solução:**
1. Descubra o chip USB do seu Arduino:
   - Olhe o chip quadrado perto do USB
   - Geralmente: CH340 ou FTDI
2. Baixe o driver:
   - CH340: https://bit.ly/CH340-Driver
   - FTDI: https://ftdichip.com/drivers/
3. Instale e reinicie o PC

---

### **❌ "Serial port busy"**

**Causa:** Arduino IDE Serial Monitor está aberto

**Solução:**
- Feche o Serial Monitor do Arduino IDE
- Depois execute: `python arduino_bridge.py`

---

### **❌ "Module 'serial' not found"**

**Causa:** Biblioteca pyserial não instalada

**Solução:**
```bash
pip install pyserial requests
```

---

### **❌ "Failed to read DHT22"**

**Causa:** Sensor não conectado ou pino errado

**Solução:**
1. Verifique conexões DHT22
2. Verifique se usou resistor 4.7kΩ
3. Teste outro pino (altere `#define DHTPIN 4` no código)

---

### **❌ "Backend não está rodando"**

**Causa:** API não foi iniciada

**Solução:**
```bash
cd backend
npm start
```

Deve aparecer:
```
✓ API rodando em: http://localhost:3000
```

---

## 📊 FLUXO DE DADOS

```
┌──────────────┐      USB       ┌──────────────┐      HTTP      ┌──────────────┐
│              │  ───────────►   │              │  ────────────► │              │
│  Arduino UNO │   (Serial)      │ Python Bridge│   (POST)       │  Backend API │
│   + Sensores │                 │   (PC/Mac)   │                │  (Node.js)   │
│              │  ◄───────────   │              │  ◄──────────── │              │
└──────────────┘                 └──────────────┘                └──────────────┘
                                                                         │
                                                                         │ HTTP
                                                                         ▼
                                                                  ┌──────────────┐
                                                                  │              │
                                                                  │  Dashboard   │
                                                                  │  (Browser)   │
                                                                  │              │
                                                                  └──────────────┘
```

---

## 📝 COMANDOS ÚTEIS

**Iniciar Backend:**
```bash
cd backend
npm start
```

**Iniciar Ponte Arduino:**
```bash
cd backend
python arduino_bridge.py
```

**Ver portas COM disponíveis (PowerShell):**
```powershell
Get-WmiObject Win32_SerialPort | Select-Object DeviceID, Description
```

**Testar API (navegador):**
```
http://localhost:3000/status
http://localhost:3000/data
```

---

## 💡 DICAS

1. **Sempre inicie o backend ANTES da ponte**
2. **Feche Serial Monitor do Arduino IDE antes de rodar a ponte**
3. **Use cabo USB de qualidade** (alguns só carregam, não transferem dados)
4. **Mantenha os 2 terminais abertos** (backend + ponte)
5. **Dashboard atualiza a cada 5 segundos automaticamente**

---

## ✅ VERIFICAÇÃO

Sistema está funcionando quando:

- ✅ Backend mostra: `✓ API rodando em: http://localhost:3000`
- ✅ Ponte mostra: `✓ Dados enviados para API!`
- ✅ Dashboard mostra: `✅ API Conectada`
- ✅ Números no dashboard mudam a cada 5 segundos

---

**SmartClass IoT © 2026 - Arduino UNO Edition**
