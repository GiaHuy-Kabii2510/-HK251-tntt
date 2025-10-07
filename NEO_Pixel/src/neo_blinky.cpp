#include "neo_blinky.h"


void neo_blinky(void *pvParameters){

    Adafruit_NeoPixel strip(LED_COUNT, NEO_PIN, NEO_GRB + NEO_KHZ800);
    strip.begin();
    // Set all pixels to off to start
    strip.clear();
    strip.show();

    while(1) {                          
    strip.setBrightness(255); // full brightness
        for(int i = 0; i < LED_COUNT; i++) strip.setPixelColor(i, strip.Color(255,0,0)); // Red
        strip.show();
        vTaskDelay(2000 / portTICK_PERIOD_MS); // keep full brightness for 2s

        // Dim to 20%
        strip.setBrightness(50);  // 20% brightness
        strip.show();
        vTaskDelay(2000 / portTICK_PERIOD_MS); // keep dimmed for 2s

        // Repeat for green
        strip.setBrightness(255);
        for(int i = 0; i < LED_COUNT; i++) strip.setPixelColor(i, strip.Color(0,255,0)); // Green
        strip.show();
        vTaskDelay(2000 / portTICK_PERIOD_MS);

        strip.setBrightness(50);
        strip.show();
        vTaskDelay(2000 / portTICK_PERIOD_MS);

        // Repeat for blue
        strip.setBrightness(255);
        for(int i = 0; i < LED_COUNT; i++) strip.setPixelColor(i, strip.Color(0,0,255)); // Blue
        strip.show();
        vTaskDelay(2000 / portTICK_PERIOD_MS);

        strip.setBrightness(50);
        strip.show();
        vTaskDelay(2000 / portTICK_PERIOD_MS);

    }
}