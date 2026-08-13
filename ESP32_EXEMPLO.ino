/*
 * SmartClass IoT - Código Exemplo ESP32
 * 
 * Este código demonstra como configurar o ESP32 para funcionar
 * com o dashboard SmartClass IoT.
 * 
 * Funcionalidades:
 * - Servidor HTTP na porta 80
 * - Endpoints /status e /data
 * - Leitura de sensores (DHT22, LDR, PIR)
 * - Resposta em JSON
 */

#include <WiFi.h>
#include <WebServer.h>
#include <DHT.h>

// ===== CONFIGURAÇÕES DE REDE =====
const char* ssid = "SUA_REDE_WIFI";        // Altere para sua rede
const char* password = "SUA_SENHA_WIFI";   // Altere para sua senha

// ===== CONFIGURAÇÕES DE PINOS =====
#define DHT_PIN 4           // Pino do sensor DHT22
#define DHT_TYPE DHT22      // Tipo do sensor (DHT11 ou DHT22)
#define LDR_PIN 34          // Pino analógico do LDR
#define PIR_PIN 5           // Pino digital do sensor PIR

// ===== OBJETOS =====
DHT dht(DHT_PIN, DHT_TYPE);
WebServer server(80);

// ===== VARIÁVEIS GLOBAIS =====
float temperature = 0.0;
int humidity = 0;
int lightLevel = 0;
int presenceCount = 0;
bool presenceDetected = false;

// ===== CONFIGURAÇÃO INICIAL =====
void setup() {
  Serial.begin(115200);
  
  // Inicializa sensores
  dht.begin();
  pinMode(PIR_PIN, INPUT);
  
  // Conecta ao Wi-Fi
  Serial.println("\n=== SmartClass IoT - ESP32 ===");
  Serial.print("Conectando ao WiFi");
  WiFi.begin(ssid, password);
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println("\n✓ WiFi conectado!");
  Serial.print("Endereço IP: ");
  Serial.println(WiFi.localIP());
  Serial.println("\nConfigure este IP no dashboard!");
  
  // Configura rotas do servidor
  server.on("/", handleRoot);
  server.on("/status", handleStatus);
  server.on("/data", handleData);
  server.onNotFound(handleNotFound);
  
  // Habilita CORS para permitir requisições do dashboard
  server.enableCORS(true);
  
  // Inicia servidor
  server.begin();
  Serial.println("✓ Servidor HTTP iniciado na porta 80");
  Serial.println("\nEndpoints disponíveis:");
  Serial.println("  - http://" + WiFi.localIP().toString() + "/");
  Serial.println("  - http://" + WiFi.localIP().toString() + "/status");
  Serial.println("  - http://" + WiFi.localIP().toString() + "/data");
}

// ===== LOOP PRINCIPAL =====
void loop() {
  server.handleClient();
  
  // Atualiza leituras dos sensores a cada 2 segundos
  static unsigned long lastUpdate = 0;
  if (millis() - lastUpdate > 2000) {
    readSensors();
    lastUpdate = millis();
  }
}

// ===== LEITURA DOS SENSORES =====
void readSensors() {
  // Lê temperatura e umidade do DHT22
  temperature = dht.readTemperature();
  humidity = dht.readHumidity();
  
  // Lê luminosidade do LDR (0-4095 -> 0-1000 lux)
  int ldrValue = analogRead(LDR_PIN);
  lightLevel = map(ldrValue, 0, 4095, 0, 1000);
  
  // Detecta presença com PIR
  presenceDetected = digitalRead(PIR_PIN);
  if (presenceDetected) {
    // Simula contagem de pessoas (pode ser melhorado com contador real)
    presenceCount = random(15, 35);
  } else {
    presenceCount = 0;
  }
  
  // Log no Serial Monitor
  Serial.println("\n--- Leituras Atualizadas ---");
  Serial.printf("Temperatura: %.1f°C\n", temperature);
  Serial.printf("Umidade: %d%%\n", humidity);
  Serial.printf("Luminosidade: %d lux\n", lightLevel);
  Serial.printf("Presença: %s (%d pessoas)\n", 
                presenceDetected ? "SIM" : "NÃO", presenceCount);
}

// ===== HANDLER: PÁGINA INICIAL =====
void handleRoot() {
  String html = "<!DOCTYPE html><html><head>";
  html += "<meta charset='UTF-8'>";
  html += "<title>SmartClass IoT - ESP32</title>";
  html += "<style>";
  html += "body { font-family: Arial; margin: 40px; background: #0a0e1a; color: #fff; }";
  html += "h1 { color: #38bdf8; }";
  html += ".card { background: #1a2035; padding: 20px; margin: 10px 0; border-radius: 10px; }";
  html += ".value { font-size: 24px; font-weight: bold; color: #38bdf8; }";
  html += "</style></head><body>";
  html += "<h1>🎓 SmartClass IoT - ESP32</h1>";
  html += "<div class='card'><h2>Status da Conexão</h2>";
  html += "<p>✓ Servidor HTTP Online</p>";
  html += "<p>IP: " + WiFi.localIP().toString() + "</p></div>";
  html += "<div class='card'><h2>Dados dos Sensores</h2>";
  html += "<p>Temperatura: <span class='value'>" + String(temperature, 1) + "°C</span></p>";
  html += "<p>Umidade: <span class='value'>" + String(humidity) + "%</span></p>";
  html += "<p>Luminosidade: <span class='value'>" + String(lightLevel) + " lux</span></p>";
  html += "<p>Presença: <span class='value'>" + String(presenceCount) + " pessoas</span></p>";
  html += "</div>";
  html += "<div class='card'><h2>Endpoints da API</h2>";
  html += "<p><a href='/status' style='color: #38bdf8;'>/status</a> - Status do dispositivo</p>";
  html += "<p><a href='/data' style='color: #38bdf8;'>/data</a> - Dados dos sensores em JSON</p>";
  html += "</div></body></html>";
  
  server.send(200, "text/html", html);
}

// ===== HANDLER: STATUS =====
void handleStatus() {
  // Adiciona headers CORS
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type");
  
  String json = "{";
  json += "\"status\":\"ok\",";
  json += "\"device\":\"ESP32\",";
  json += "\"uptime\":" + String(millis() / 1000) + ",";
  json += "\"ip\":\"" + WiFi.localIP().toString() + "\",";
  json += "\"rssi\":" + String(WiFi.RSSI());
  json += "}";
  
  server.send(200, "application/json", json);
  Serial.println("→ Status requisitado");
}

// ===== HANDLER: DADOS =====
void handleData() {
  // Adiciona headers CORS
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type");
  
  // Verifica se os dados são válidos
  if (isnan(temperature) || isnan(humidity)) {
    server.send(500, "application/json", "{\"error\":\"Falha na leitura dos sensores\"}");
    return;
  }
  
  String json = "{";
  json += "\"temperature\":" + String(temperature, 1) + ",";
  json += "\"humidity\":" + String(humidity) + ",";
  json += "\"light\":" + String(lightLevel) + ",";
  json += "\"presence\":" + String(presenceCount);
  json += "}";
  
  server.send(200, "application/json", json);
  Serial.println("→ Dados enviados ao dashboard");
}

// ===== HANDLER: NÃO ENCONTRADO =====
void handleNotFound() {
  server.send(404, "application/json", "{\"error\":\"Endpoint não encontrado\"}");
}

/*
 * ===== GUIA DE INSTALAÇÃO =====
 * 
 * 1. BIBLIOTECAS NECESSÁRIAS:
 *    - WiFi (já inclusa no ESP32)
 *    - WebServer (já inclusa no ESP32)
 *    - DHT sensor library (instale pela IDE)
 * 
 * 2. CONEXÕES DOS SENSORES:
 *    DHT22:
 *      - VCC → 3.3V
 *      - GND → GND
 *      - DATA → GPIO 4
 *    
 *    LDR (com resistor de 10kΩ):
 *      - Um lado → 3.3V
 *      - Outro lado → GPIO 34 e resistor
 *      - Resistor → GND
 *    
 *    PIR (HC-SR501):
 *      - VCC → 5V
 *      - GND → GND
 *      - OUT → GPIO 5
 * 
 * 3. CONFIGURAÇÃO:
 *    - Altere o SSID e senha do WiFi no início do código
 *    - Faça upload para o ESP32
 *    - Abra o Serial Monitor (115200 baud)
 *    - Copie o endereço IP mostrado
 *    - Configure no dashboard (Configurações)
 * 
 * 4. TESTE:
 *    - Abra o navegador em: http://[IP_DO_ESP32]/
 *    - Você deve ver a página de status
 *    - Teste os endpoints:
 *      - http://[IP_DO_ESP32]/status
 *      - http://[IP_DO_ESP32]/data
 * 
 * 5. TROUBLESHOOTING:
 *    - LED do ESP32 piscando? Está tentando conectar ao WiFi
 *    - Sem IP no Serial? Verifique SSID e senha
 *    - Dados NaN? Verifique conexões do DHT22
 *    - Dashboard não conecta? Verifique CORS e mesma rede
 * 
 * ===== MELHORIAS POSSÍVEIS =====
 * 
 * - Adicionar sensor de CO2 (MQ-135)
 * - Implementar controle de relés para automação
 * - Salvar dados em SD card
 * - Adicionar display OLED
 * - Implementar OTA (atualização remota)
 * - Adicionar autenticação HTTP
 * - Usar MQTT para comunicação
 * 
 * ===== LICENÇA =====
 * 
 * Código livre para uso educacional
 * SmartClass IoT © 2026
 */
