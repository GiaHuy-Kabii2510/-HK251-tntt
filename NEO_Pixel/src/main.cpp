#include "neo_blinky.h"

void setup() {
  Serial.begin(115200);

  xTaskCreate( neo_blinky, "Task NEO Blink" ,2048  ,NULL  ,2 , NULL);

}

void loop() {
  
}