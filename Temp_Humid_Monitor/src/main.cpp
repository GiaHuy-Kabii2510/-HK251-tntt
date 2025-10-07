#include <Arduino.h>
#include<Wire.h>
#include<DHT20.h>

DHT20 dht20;

void TaskTempHumidControl(void *pvParameters) {
  while(1){
    dht20.read();

    float humid = dht20.getHumidity();
    float temp = dht20.getTemperature();

    if (isnan(humid) || isnan(temp)){
      Serial.println("Failed to read from DHT sensor");
      temp = humid = -1;
    }

    Serial.print("Humidity: ");
    Serial.print(humid);
    Serial.print("%  Temperature: ");
    Serial.print(temp);
    Serial.println("°C");
        
    vTaskDelay(2000);
  }

}


void setup() {
  // put your setup code here, to run once:
  Serial.begin(115200);
  Wire.begin(11,12);
  dht20.begin();
  xTaskCreate(TaskTempHumidControl, "Temperature and Humidity Control", 2048, NULL, 1 , NULL);
}

void loop() {

}