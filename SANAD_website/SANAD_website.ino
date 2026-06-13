#include <WiFi.h>
#include <WebServer.h>
#include <ESPmDNS.h>
#include <Wire.h>
#include "MAX30100_PulseOximeter.h"

// ======= WiFi Settings =======
const char* ssid     = "Black Snow";
const char* password = "Black Snow011";

// ======= Sensor =======
PulseOximeter pox;
WebServer server(80);

// Shared data (volatile for cross-core access)
volatile float g_hr   = 0;
volatile float g_spo2 = 0;

// Smooth filter alpha
float alpha = 0.15;

uint32_t tsLastReport = 0;
uint32_t lastBeatTime = 0;

void onBeatDetected() {
  Serial.println("Beat!");
  lastBeatTime = millis();
  digitalWrite(2, HIGH); // Turn on built-in LED
  // Will turn it off in the main loop after 100ms
}

// ======= Web Handlers =======
void handleData() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  
  String json = "{";
  json += "\"hr\":"   + String((float)g_hr,  1) + ",";
  json += "\"spo2\":" + String((float)g_spo2, 1);
  json += "}";
  server.send(200, "application/json", json);
}

void handleOptions() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  server.send(204);
}

void handleRoot() {
  String html = "<html><body style='font-family:Arial;background:#111;color:white;text-align:center;padding:50px'>";
  html += "<h1>SANAD Heart Monitor</h1>";
  html += "<p>HR: " + String((float)g_hr, 1) + " BPM &nbsp;|&nbsp; SpO2: " + String((float)g_spo2, 1) + " %</p>";
  html += "<script>setTimeout(()=>location.reload(), 1000)</script>";
  html += "</body></html>";
  server.send(200, "text/html", html);
}

// ======= Web Server Task (runs on Core 0) =======
void webServerTask(void* pvParameters) {
  Serial.println("[WebTask] Server task started on Core 0");
  server.on("/", handleRoot);
  server.on("/data", HTTP_GET, handleData);
  server.on("/data", HTTP_OPTIONS, handleOptions);
  server.begin();
  Serial.println("[WebTask] HTTP Server started on port 80");
  for (;;) {
    server.handleClient();
    vTaskDelay(1); // yield to avoid watchdog
  }
}

// ======= Setup =======
void setup() {
  Serial.begin(115200);
  delay(200);
  Serial.println("\n=== SANAD Heart Monitor Starting ===");

  // === I2C HARDWARE BUG WORKAROUND ===
  // Cheap MAX30100 boards pull I2C lines to 1.8V instead of 3.3V.
  // Enabling ESP32 internal pull-ups helps raise the voltage to a readable level.
  pinMode(21, INPUT_PULLUP);
  pinMode(22, INPUT_PULLUP);
  
  // Initialize I2C on pins 21 (SDA) and 22 (SCL)
  Wire.begin(21, 22);
  Wire.setClock(100000); // Force 100kHz standard speed for stability

  Serial.println("Initializing MAX30100...");
  if (!pox.begin()) {
    Serial.println("FAILED to initialize MAX30100. Check wiring!");
    while (1) { delay(1000); }
  }
  Serial.println("MAX30100 SUCCESS");

  // Onboard LED for beat feedback
  pinMode(2, OUTPUT);
  digitalWrite(2, LOW);

  // We rely on the library's default LED current which is much safer for generic modules
  // (50mA often causes brownout resets on cheap boards)
  pox.setOnBeatDetectedCallback(onBeatDetected);

  // Connect to WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  int retries = 0;
  while (WiFi.status() != WL_CONNECTED && retries < 30) {
    delay(500);
    Serial.print(".");
    retries++;
  }
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("\nWiFi FAILED! Check SSID/password.");
    while (1) { delay(1000); }
  }
  Serial.println("\nWiFi Connected!");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());

  // Start mDNS
  if (MDNS.begin("sanad")) {
    Serial.println("mDNS: sanad.local");
    MDNS.addService("http", "tcp", 80);
  }

  // Start web server on Core 0 (sensor runs on Core 1 = main loop)
  xTaskCreatePinnedToCore(
    webServerTask,   // task function
    "WebServerTask", // task name
    8192,            // stack size
    NULL,            // parameters
    1,               // priority
    NULL,            // task handle
    0                // Core 0
  );

  Serial.println("=== Setup complete. Sensor running on Core 1 ===");
}

// ======= Main Loop (Core 1) — Sensor only =======
void loop() {
  // Update sensor — must be called as fast as possible
  pox.update();

  float hr   = pox.getHeartRate();
  float spo2 = pox.getSpO2();

  // Turn off built-in LED 100ms after a beat
  if (millis() - lastBeatTime > 100) {
    digitalWrite(2, LOW);
  }

  // If no beat for 3 seconds, reset values to 0
  if (millis() - lastBeatTime > 3000) {
    g_hr = 0;
    g_hr = 0;
    g_spo2 = 0;
  } else {
    // Smooth HR
    if (hr > 40 && hr < 220) {
      if (g_hr == 0) g_hr = hr;
      else           g_hr = alpha * hr + (1 - alpha) * g_hr;
    }

    // Smooth SpO2
    if (spo2 > 50 && spo2 <= 100) {
      if (g_spo2 == 0) g_spo2 = spo2;
      else             g_spo2 = alpha * spo2 + (1 - alpha) * g_spo2;
    }
  }

  // Print every second
  if (millis() - tsLastReport > 1000) {
    Serial.print("HR: ");   Serial.print((float)g_hr,   1);
    Serial.print(" BPM | SpO2: "); Serial.println((float)g_spo2, 1);
    tsLastReport = millis();
  }
}
