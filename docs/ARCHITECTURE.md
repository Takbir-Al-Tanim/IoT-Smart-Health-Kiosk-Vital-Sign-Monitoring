# System architecture

[← Back to main README](../README.md)

![Three-layer kiosk architecture](../assets/architecture.png)

The project is organized into three layers. The diagram is a simplified reconstruction of the architecture described in Section IV of the manuscript.

## 1. Sensing layer

Sensors change a physical measurement into an electrical or digital signal. The controller reads these signals.

- **MAX30100:** pulse rate and estimated blood oxygen saturation (SpO₂).
- **DS18B20:** a temperature sensor used by the project for body temperature.
- **AD8232:** a module that acquires an analog single-lead ECG signal.
- **DHT11:** room temperature and relative humidity; this is not a body-temperature sensor.
- **Blood pressure:** included in the reported results, but its sensor, method and interface are not named. It is not implemented in the demo.

## 2. Processing layer

The controller collects the sensor signals and prepares them for display. The manuscript describes basic ECG noise filtering, averaging temperature and SpO₂ readings, and formatting data for network transmission. Filter settings, sampling rates and original source code were not provided.

The 16×2 LCD gives local feedback. The buzzer is described as a local warning mechanism. Local and cloud paths are represented separately.

The manuscript names a NodeMCU ESP8266 and also shows/describes an Arduino-style R3 board; the exact board and software running on each processor need verification. The architecture therefore illustrates logical data flow rather than physical wiring.

## 3. Application layer

With network access, the controller sends measurements to an IoT platform. The platform makes readings available to web and mobile dashboards, and the manuscript describes logging and alerting. Its firmware section mentions ThingSpeak, and other sections mention Blynk. The supplied charts are labeled ThingSpeak. The specific deployed platform and configuration are not confirmed by the PDF alone.

The local path is designed to be useful even when the cloud is unavailable. The demo illustrates this by continuing local updates while skipping uploads. This is a newly implemented simulation behavior, not a verified firmware buffering/retry policy.

## Five-step data flow

| Step | Input | Operation | Output |
| --- | --- | --- | --- |
| 1. Sense | Physical/environmental signals | Acquire from appropriate sensor | Sensor values |
| 2. Process | Sensor values | Validate and prepare; filter/average as appropriate | Measurement record |
| 3. Display | Measurement record | Show latest locally, optional event indication | LCD and buzzer |
| 4. Transfer | Measurement record + connection | Send through Wi-Fi when available | Cloud delivery |
| 5. Review | Delivered records | Display and log records | Web/mobile dashboard |

![Animated data flow](../assets/system-walkthrough.gif)

## Original diagrams

The following figures were extracted from the supplied manuscript without changing their technical content. Review them with the project team before wiring or public redistribution.

- [Original architecture — Figure 1](../assets/paper-figures/original-architecture.jpeg)
- [Original block diagram — Figure 3](../assets/paper-figures/original-block-diagram.jpeg)
- [Original circuit illustration — Figure 4](../assets/paper-figures/original-circuit.png)

The circuit drawing is archived as research documentation, **not** as a validated or ready-to-wire schematic.
