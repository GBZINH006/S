// ==========================================
// SMARTCLASS IoT - ARDUINO UNO (USB/Serial)
// ==========================================
// 
// Este código lê os sensores e envia via Serial (USB)
// Um script Python no PC recebe e envia para a API
//
// HARDWARE:
// - Arduino UNO
// - DHT22 → Pino 4
// - LDR → Pino A0
//
// ==========================================

#include <DHT.h>

// Configurações DHT22
#define DHTPIN 4
#define DHTTYPE DHT22

// Configurações LDR
#define LDR_PIN A0

// Intervalo de leitura (milissegundos)
const unsigned long INTERVALO = 5000;  // 5 segundos

DHT dht(DHTPIN, DHTTYPE);
unsigned long ultimaLeitura = 0;

void setup() {
  Serial.begin(115200);
  
  // Aguarda Serial estar pronto
  while (!Serial) {
    ; 
  }
  
  Serial.println();
  Serial.println("╔══════════════════════════════════════════════════════════╗");
  Serial.println("║                                                          ║");
  Serial.println("║     🌡️  SMARTCLASS IoT - ARDUINO UNO SENSOR NODE 🌡️     ║");
  Serial.println("║                                                          ║");
  Serial.println("╚══════════════════════════════════════════════════════════╝");
  Serial.println();
  
  dht.begin();
  Serial.println("✓ Sensor DHT22 inicializado");
  Serial.println("✓ Sensor LDR configurado");
  Serial.println();
  Serial.println("═══════════════════════════════════════════════════════════");
  Serial.println("📡 Aguardando comandos...");
  Serial.println();
}

void loop() {
  unsigned long agora = millis();
  
  // Envia dados no intervalo definido
  if (agora - ultimaLeitura >= INTERVALO) {
    ultimaLeitura = agora;
    enviarDados();
  }
  
  // Processa comandos via Serial
  if (Serial.available() > 0) {
    String comando = Serial.readStringUntil('\n');
    comando.trim();
    
    if (comando == "READ" || comando == "GET") {
      enviarDados();
    }
  }
}

void enviarDados() {
  // Lê temperatura e umidade
  float temperatura = dht.readTemperature();
  float umidade = dht.readHumidity();
  
  // Valida leitura DHT22
  if (isnan(temperatura) || isnan(umidade)) {
    Serial.println("ERROR:Falha ao ler DHT22");
    return;
  }
  
  // Lê luminosidade (LDR)
  int ldrValue = analogRead(LDR_PIN);
  int luminosidade = map(ldrValue, 0, 1023, 0, 1000);
  
  // Calcula sensação térmica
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
  
  // Envia JSON via Serial
  Serial.print("DATA:");
  Serial.print("{");
  Serial.print("\"temperatura\":");
  Serial.print(temperatura, 1);
  Serial.print(",\"umidade\":");
  Serial.print(umidade, 1);
  Serial.print(",\"sensacaoTermica\":");
  Serial.print(sensacaoTermica, 1);
  Serial.print(",\"luminosidade\":");
  Serial.print(luminosidade);
  Serial.print(",\"nivelLuz\":\"");
  Serial.print(nivelLuz);
  Serial.println("\"}");
}

float calcularSensacaoTermica(float temp, float umidade) {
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
