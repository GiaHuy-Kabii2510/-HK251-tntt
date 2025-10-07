#include <Arduino.h>
#define LED_PIN GPIO_NUM_48
void TaskLEDControl(void *pvParameters) {
  pinMode(LED_PIN, OUTPUT); // Initialize LED pin
  int ledState = 0;
  while(1) {
    
    digitalWrite(LED_PIN,ledState? HIGH : LOW);
    ledState = !ledState;
    vTaskDelay(1000);
  }
}


void setup() {
  // put your setup code here, to run once:
  Serial.begin(115200);
  xTaskCreate(TaskLEDControl, "LED Control", 2048, NULL, 2, NULL);
}

void loop() {
  // Serial.println("Hello Custom Board");
  // delay(1000);
}