#include "global.h"

#include "temp_humi_monitor.h"
#include "tinyml.h"



void setup() {
  Serial.begin(115200);

  xTaskCreate( temp_humi_monitor, "Task TEMP HUMI Monitor" ,2048  ,NULL  ,2 , NULL);
  xTaskCreate( tiny_ml_task, "Tiny ML Task" ,2048  ,NULL  ,2 , NULL);
}

void loop() {
  
}