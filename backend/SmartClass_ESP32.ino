#include <WiFi.h>
#include <HTTPClient.h>
#include <DHT.h>

// ==========================================
// CONFIGURAÇÕES - ALTERE AQUI
// ==========================================

// WiFi - CONFIGURE COM SEU WIFI
const char* ssid = "SEU_WIFI";        // ← ALTERE: Nome da sua rede WiFi
const char* password = "SUA_SENHA";    // ← ALTERE: Senha do WiFi

// API Backend - JÁ CONFIGURADO COM IP DO SEU PC
const char* apiURL = "http://10.121.36.131:3000/data";  // ✅ IP detectado automaticamente

// Sensores
#define DHTPIN 4          // Pino do DHT22
#define DHTTYPE DHT22     // Tipo do sensor (DHT22 ou DHT11)
#define LDR_PIN 34        // Pino do LDR (analógico)

// Intervalo de envio (milissegundos)
const unsigned long INTERVALO_ENVIO = 5000;  // 5 segundos

// ==========================================
// OBJETOS GLOBAIS
// ==========================================

DHT dht(DHTPIN, DHTTYPE);
HTTPClient http;
unsigned long ultimoEnvio = 0;

// ==========================================
// SETUP
// ==========================================

void setup() {
  Serial.begin(115200);
  
  Serial.println("\n\n");
  Serial.println("╔══════════════════════════════════════════════════════════╗");
  Serial.println("║                                                          ║");
  Serial.println("║        🌡️  SMARTCLASS IoT - ESP32 SENSOR NODE 🌡️        ║");
  Serial.println("║                                                          ║");
  Serial.println("╚══════════════════════════════════════════════════════════╝");
  Serial.println("");
  
  // Inicializa sensor DHT22
  dht.begin();
  Serial.println("✓ Sensor DHT22 inicializado");
  
  // Conecta ao WiFi
  Serial.print("⏳ Conectando ao WiFi");
  WiFi.begin(ssid, password);
  
  int tentativas = 0;
  while (WiFi.status() != WL_CONNECTED && tentativas < 30) {
    delay(500);
    Serial.print(".");
    tentativas++;
  }
  
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println(" ✓");
    Serial.println("✓ WiFi conectado!");
    Serial.print("✓ IP local: ");
    Serial.println(WiFi.localIP());
    Serial.print("✓ API Backend: ");
    Serial.println(apiURL);
    Serial.println("");
    Serial.println("═══════════════════════════════════════════════════════════");
    Serial.println("📡 Iniciando envio de dados...");
    Serial.println("");
  } else {
    Serial.println(" ✗");
    Serial.println("❌ Falha ao conectar WiFi!");
    Serial.println("⚠️  Verifique SSID e senha");
  }
}

// ==========================================
// LOOP PRINCIPAL
// ==========================================

void loop() {
  // Verifica se está conectado ao WiFi
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("⚠️  WiFi desconectado. Tentando reconectar...");
    WiFi.begin(ssid, password);
    delay(5000);
    return;
  }
  
  // Envia dados no intervalo definido
  unsigned long agora = millis();
  if (agora - ultimoEnvio >= INTERVALO_ENVIO) {
    ultimoEnvio = agora;
    enviarDados();
  }
}

// ==========================================
// FUNÇÕES
// ==========================================

void enviarDados() {
  // Lê temperatura e umidade
  float temperatura = dht.readTemperature();
  float umidade = dht.readHumidity();
  
  // Valida leitura DHT22
  if (isnan(temperatura) || isnan(umidade)) {
    Serial.println("❌ Falha ao ler DHT22!");
    return;
  }
  
  // Lê luminosidade (LDR)
  int luminosidade = analogRead(LDR_PIN);
  luminosidade = map(luminosidade, 0, 4095, 0, 1000);  // Mapeia para 0-1000 lux
  
  // Calcula sensação térmica (Heat Index)
  float sensacaoTermica = calcularSensacaoTermica(temperatura, umidade);
  
  // Determina nível de luz
  String nivelLuz;
  if (luminosidade < 100) {
    nivelLuz = "Escuro";
  } else if (luminosidade < 500) {
    nivelLuz = "Normal";
  } else {
    nivelLuz = "Claro";
  }
  
  // Monta JSON
  String json = "{";
  json += "\"temperatura\":" + String(temperatura, 1) + ",";
  json += "\"umidade\":" + String(umidade, 1) + ",";
  json += "\"sensacaoTermica\":" + String(sensacaoTermica, 1) + ",";
  json += "\"luminosidade\":" + String(luminosidade) + ",";
  json += "\"nivelLuz\":\"" + nivelLuz + "\"";
  json += "}";
  
  // Mostra no Serial
  Serial.println("📤 Enviando dados:");
  Serial.println(json);
  
  // Envia via HTTP POST
  http.begin(apiURL);
  http.addHeader("Content-Type", "application/json");
  
  int httpCode = http.POST(json);
  
  if (httpCode > 0) {
    if (httpCode == HTTP_CODE_OK) {
      Serial.println("✓ Dados enviados com sucesso!");
    } else {
      Serial.printf("⚠️  Resposta HTTP: %d\n", httpCode);
    }
    String payload = http.getString();
    Serial.println("Resposta: " + payload);
  } else {
    Serial.printf("❌ Erro ao enviar: %s\n", http.errorToString(httpCode).c_str());
    Serial.println("⚠️  Verifique se o backend está rodando!");
  }
  
  http.end();
  Serial.println("───────────────────────────────────────────────────────────");
}

float calcularSensacaoTermica(float temp, float umidade) {
  // Fórmula Heat Index simplificada
  float hi = temp;
  
  if (temp >= 27) {
    hi = -8.78469475556 + 
         1.61139411 * temp + 
         2.33854883889 * umidade + 
         -0.14611605 * temp * umidade + 
         -0.012308094 * temp * temp + 
         -0.0164248277778 * umidade * umidade + 
         0.002211732 * temp * temp * umidade + 
         0.00072546 * temp * umidade * umidade + 
         -0.000003582 * temp * temp * umidade * umidade;
  }
  
  return hi;
}
