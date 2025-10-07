#include "mainserver.h"
#include "global.h"
#include "temp_humi_monitor.h"

void setup() {
  Serial.begin(115200);

  xTaskCreate( main_server_task, "Web server" ,8192  ,NULL  ,2 , NULL);
  xTaskCreate( temp_humi_monitor, "" ,2048  ,NULL  ,2 , NULL);

}

void loop() {
  
}