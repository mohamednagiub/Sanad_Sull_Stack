#include <Wire.h>
#include "MAX30100.h"

MAX30100 sensor;

void setup() {
    Serial.begin(115200);
    delay(500);
    Serial.println("\n=== MAX30100 RAW DATA TEST ===");
    
    Wire.begin(21, 22);
    
    if (!sensor.begin()) {
        Serial.println("FAILED to initialize MAX30100. Check wiring!");
        while (1) { delay(1000); }
    }
    Serial.println("MAX30100 initialized successfully.");
    
    // Set to high resolution and max current to test LED penetration
    sensor.setMode(MAX30100_MODE_SPO2_HR);
    sensor.setLedsCurrent(MAX30100_LED_CURR_50MA, MAX30100_LED_CURR_50MA);
    sensor.setLedsPulseWidth(MAX30100_SPC_PW_1600US_16BITS);
    sensor.setSamplingRate(MAX30100_SAMPRATE_100HZ);
    sensor.setHighresModeEnabled(true);
}

void loop() {
    uint16_t ir, red;
    sensor.update();
    
    // Print raw values every time they are available
    while (sensor.getRawValues(&ir, &red)) {
        Serial.print("IR: ");
        Serial.print(ir);
        Serial.print(" \tRED: ");
        Serial.println(red);
    }
}
