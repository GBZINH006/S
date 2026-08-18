#include <DHT.h>

#define DHTPIN 2
#define DHTTYPE DHT22
#define LDRPIN A0

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(9600);
  dht.begin();

  delay(2000);
}

void loop() {

  delay(2000);

  float umidade = dht.readHumidity();
  float temperatura = dht.readTemperature();

  if (isnan(umidade) || isnan(temperatura)) {
    return;
  }

  float sensacaoTermica =
    dht.computeHeatIndex(temperatura, umidade, false);

  int luminosidade = analogRead(LDRPIN);

  String nivelLuz;

  if (luminosidade < 300) {
    nivelLuz = "Escuro";
  }
  else if (luminosidade < 700) {
    nivelLuz = "Iluminacao normal";
  }
  else {
    nivelLuz = "Muito claro";
  }

  // Envia os dados como JSON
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