# Cost-Effective IoT Smart Health Kiosk

**A low-cost, multi-sensor IoT research prototype for vital-sign screening and remote data visualization.**

Developed by students of the Department of Computer Science and Engineering at **Independent University, Bangladesh (IUB)**.

[Architecture](#system-architecture) · [Animation](#system-animation) · [Try the demo](#interactive-demo) · [Hardware](#hardware-components) · [Results](#reported-results) · [Upload guide](UPLOAD_TO_GITHUB.md)

> **Project status:** The supplied research manuscript describes a physical prototype. This repository contains its documentation, original manuscript figures, sample comparison data, and a newly developed, runnable browser simulation. The original embedded firmware and cloud configuration were not supplied. This is an educational and research prototype, not a clinically validated or diagnostic device.

## Overview

Many small clinics and community facilities have limited access to expensive monitoring equipment. The project explores whether affordable sensors and an internet-connected microcontroller can bring several measurements together in one compact kiosk.

The kiosk is designed to collect body temperature, pulse rate, blood oxygen saturation (SpO₂), single-lead ECG and environmental readings. The controller prepares data for a local LCD and an IoT dashboard, so information can be viewed at the device or remotely when a network connection is available. Blood pressure is also reported in the manuscript, but its sensor and measurement method are not specified.

The primary goal is **low-cost, accessible vital-sign monitoring research**, rather than making a medical diagnosis or replacing clinical equipment.

## Key features

| Feature | In simple words |
| --- | --- |
| Multiple sensors | Several measurements can be collected in one device. |
| Local display | A small LCD shows readings directly at the kiosk. |
| Wi-Fi connectivity | The controller can transfer readings to an online dashboard. |
| Remote visualization | Web or mobile interfaces can display received measurements and their history. |
| Event indication | The manuscript describes a buzzer and dashboard alerts. The browser demo uses only manually triggered test events. |
| Cost-conscious design | The prototype uses commonly available low-cost modules. |
| Browser simulation | Explore the sensing, display, communication and review process without real equipment. |

## System architecture

![Smart Health Kiosk three-layer system architecture, showing sensors, processing, local LCD and buzzer, and cloud dashboard](assets/architecture.png)

The architecture uses three layers:

| Layer | What it does | Main components |
| --- | --- | --- |
| **Sensing** | Collects measurements from the body and environment. | MAX30100, DS18B20, AD8232, DHT11 |
| **Processing** | Collects and prepares the measurements, displays local feedback, and manages communication. | Microcontroller, LCD, buzzer |
| **Application** | Receives records over Wi-Fi and presents them for remote review. | IoT cloud, web/mobile dashboard |

The paper references both a NodeMCU ESP8266 and an R3-style board, and mentions both ThingSpeak and Blynk. The diagram therefore shows documented logical roles without inventing an exact controller configuration or cloud integration.

Read the [detailed architecture explanation](docs/ARCHITECTURE.md).

## System animation

![Animated five-step walkthrough from sensing to the dashboard](assets/system-walkthrough.gif)

The animation illustrates the complete data journey:

1. **Sense:** the modules collect sample measurements.
2. **Process:** the controller prepares a measurement record.
3. **Display:** the local LCD presents readings and the buzzer can provide event feedback.
4. **Transfer:** the controller sends records through Wi-Fi when available.
5. **Review:** the dashboard displays its received records.

The animation is an illustration of the proposed workflow, not an experimental recording. A static alternative is provided above for readers who prefer not to view motion.

## Interactive demo

A small browser application demonstrates the data flow using **synthetic values only**. It works without API keys, a cloud service, real patients or connected equipment.

### Quick start — no installation

1. Download or clone this repository.
2. Open the folder.
3. Open `demo/index.html` in a modern web browser.
4. Press **Play demo**.

Alternatively, start a local HTTP server from the repository root:

```bash
python3 -m http.server 8000
```

Visit: `http://localhost:8000/demo/`.

### Explore the simulation

| Action | What you will see |
| --- | --- |
| Play demo / Next step | Highlighted architecture steps and simulated records |
| Wi-Fi off | Local readings continue, but the virtual upload is skipped |
| Wi-Fi on | Subsequent virtual samples can reach the dashboard |
| Trigger | A manually queued test event and virtual buzzer indicator |
| View history | Recent delivered samples and a synthetic pulse trend |
| Export CSV | Save the mock dashboard readings to a file |
| Reset | Clear the current simulation |

The ECG illustration is stylized and is **not** a measured signal. Blood pressure is deliberately not simulated because its original implementation is insufficiently documented. The demo does not detect medical conditions or generate medical alarms.

[Demo source](demo/) · [Step-by-step user guide](docs/DEMO_GUIDE.md)

## Hardware components

<div align="center">
  <img src="assets/paper-figures/prototype-hardware.jpeg" alt="Original health kiosk breadboard prototype with controller, sensors, and LCD from the manuscript" width="400">
  <p><em>Original prototype photograph, Figure 2 of the supplied research manuscript.</em></p>
</div>

| Component | What it is used for |
| --- | --- |
| MAX30100 pulse oximeter | Pulse rate and estimated oxygen saturation |
| DS18B20 temperature sensor | Temperature measurement at the body |
| AD8232 ECG module | Single-lead electrical signal from the heart |
| DHT11 sensor | Ambient temperature and humidity |
| Controller (ESP8266 / R3 board reported) | Reading sensors, preparing data and coordinating output |
| 16×2 I²C LCD | Showing information at the kiosk |
| Buzzer | Local event indication |
| Power adapter and buck converters | Supplying regulated power to the system |
| Blood pressure subsystem | Reported, but the sensor and interface are not specified |

### Original design figures

- [Original system architecture (Fig. 1)](assets/paper-figures/original-architecture.jpeg)
- [Original block diagram (Fig. 3)](assets/paper-figures/original-block-diagram.jpeg)
- [Original circuit illustration (Fig. 4)](assets/paper-figures/original-circuit.png)

These figures are retained as research documentation. The pin assignments, power requirements and exact controller vary across descriptions in the manuscript; do not use them as a verified wiring guide. Read the [hardware notes](docs/HARDWARE.md) for the limitations and information to recover before a real build.

## How the software is organized

The manuscript describes firmware development in Arduino IDE, sensor acquisition, basic preprocessing, data formatting and transmission to an IoT platform.

The newly prepared browser demo implements the same broad flow as a simple state machine:

- **Sensor model:** produces deterministic, illustrative samples.
- **Controller model:** advances through sensing, processing, local display and network transfer.
- **Virtual connection:** enables or skips uploads based on the simulated Wi-Fi switch.
- **Dashboard:** displays the latest local measurements and separately tracks delivered history.
- **Test event:** demonstrates a buzzer flag without applying medical thresholds.
- **CSV export:** exports only synthetic records received by the virtual dashboard.

The [firmware folder](firmware/README.md) contains the expected source layout and conceptual flow. Add the actual, validated embedded source when it is recovered.

## Technology and project tools

| Area | Technology |
| --- | --- |
| Embedded hardware | ESP8266 and R3 board reported; MAX30100, DS18B20, AD8232, DHT11 |
| Original embedded development (reported) | Arduino IDE |
| Original IoT connectivity (reported) | Wi-Fi; ThingSpeak / Blynk |
| Browser simulation (included) | HTML, CSS, JavaScript, Canvas |
| Visualization asset generation (included) | Python, Pillow, Matplotlib |
| Data and tests (included) | CSV, JSON, Node.js built-in test runner |

## Reported results

The manuscript describes a bench-level evaluation comparing kiosk readings with commercial reference devices. It reports 30 samples per parameter, but the supplied tables print five pairs each for body temperature, oxygen saturation and pulse rate.

| Metric | Reported result |
| --- | --- |
| Body temperature | ±0.3 °C mean error (paper wording) |
| SpO₂ | 97.5% mean accuracy |
| Pulse rate | 96.8% accuracy |
| ECG | Consistent waveform patterns reported |
| Ambient temperature | ±1 °C |
| Relative humidity | ±2% RH |
| Acquisition + cloud upload time | Average 2.1 seconds |
| Wi-Fi packet loss | Less than 3% |
| Power consumption | Approximately 3.8 W |

![Comparison of five example reference and kiosk pairs from each of Tables I–III](assets/sample-results.png)

The figure is generated from the actual tabulated examples in the supplied manuscript. The reported results are not independent clinical validation, and the full raw dataset and calculation methods were not supplied.

[Evaluation notes and limitations](docs/EVALUATION.md) · [Sample comparison CSV](data/paper-sample-comparisons.csv)

## Cost estimate

The abstract and introduction report a prototype cost of approximately **3,500 BDT** (about **USD 35**, as stated in the manuscript). A later comparison section gives a range of USD 40–50. The exact bill of materials and current market prices were not supplied, so the cost is a reported estimate rather than a verified purchase budget.

## Potential applications

With appropriate verification, safety review and validation, this research direction could be explored for:

- Rural or community health outreach programs.
- Pharmacy or campus screening research.
- Remote patient-monitoring research.
- Low-cost biomedical and embedded IoT education.
- Prototyping data dashboards for healthcare technology.

The supplied materials do not establish that the kiosk is ready for deployment on patients or in clinical environments.

## Repository structure

```text
IoT-Smart-Health-Kiosk/
├── README.md
├── UPLOAD_TO_GITHUB.md
├── CITATION.md
├── LICENSE-NOTE.md
├── requirements-visuals.txt
├── .gitignore
├── .nojekyll
├── assets/
│   ├── architecture.png
│   ├── system-walkthrough.gif
│   ├── sample-results.png
│   └── paper-figures/
│       ├── original-architecture.jpeg
│       ├── original-block-diagram.jpeg
│       ├── original-circuit.png
│       └── prototype-hardware.jpeg
├── demo/
│   ├── index.html
│   ├── style.css
│   ├── simulator.js
│   └── app.js
├── docs/
│   ├── ARCHITECTURE.md
│   ├── HARDWARE.md
│   ├── DEMO_GUIDE.md
│   ├── EVALUATION.md
│   └── DATA_AND_PRIVACY.md
├── data/
│   ├── README.md
│   ├── paper-sample-comparisons.csv
│   └── synthetic-example.json
├── firmware/
│   ├── README.md
│   └── FIRMWARE_FLOW.md
├── tools/
│   ├── build_visuals.py
│   └── plot_results.py
└── tests/
    ├── simulator.test.js
    └── app.test.js
```

### Rebuild the figures

Optional — the ready-made images and GIF are already included.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-visuals.txt
python tools/build_visuals.py
python tools/plot_results.py
```

### Run automated checks

With Node.js 18 or later:

```bash
node --test tests/*.test.js
node --check demo/app.js
```

The tests check deterministic data generation, state changes, simulated Wi-Fi availability, history, test-event handling, reset and CSV export. The application test uses a lightweight simulated DOM to exercise the UI handlers; it is not a substitute for a real-browser visual test.

## Limitations

- The original source code, exact board roles and stable pin map were not supplied.
- The manuscript mentions two IoT platforms; the final platform and account configuration are not confirmed.
- Blood pressure is reported, but the sensor/interface and quantitative validation details are absent.
- The full set of 30 samples per parameter and raw ECG data were not included.
- Clinical-grade calibration, electrical safety, data privacy, and validation are required before considering use with real people.
- The reported cost, average response time, power and accuracy figures are not independently verified by this repository.

## Future work

- Recover original firmware and document the exact sensor and board configuration.
- Verify the electrical design and test methodology.
- Establish reproducible calibration and complete evaluation datasets.
- Evaluate network reliability and secure access to data.
- Explore an approved electronic health record integration.
- Investigate AI-assisted health analytics only with appropriate data, validation and oversight.

These are proposed improvements, not features already delivered by this package.

## Research team

| Author | Affiliation |
| --- | --- |
| Md. Takbir Al Tanim | Independent University, Bangladesh |
| Mosfiqa Akter Sohely | Independent University, Bangladesh |
| Mahreen Abedin Rasin | Independent University, Bangladesh |
| Md. Shamim Ahmed | Independent University, Bangladesh |
| Tirtha Roy Chowdhury | Independent University, Bangladesh |

**Research title:** *Cost-Effective IoT Smart Health Kiosk for Reliable Vital-Sign Assessment.*

See [research attribution](CITATION.md). Publication status, venue and DOI have not been confirmed. Please confirm permission to redistribute the manuscript figures and choose a project license before public release; see [licensing notes](LICENSE-NOTE.md).

## GitHub setup

[Follow the upload guide](UPLOAD_TO_GITHUB.md) to upload the complete folder and optionally publish the simulation with GitHub Pages.
