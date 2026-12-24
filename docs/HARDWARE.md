# Hardware overview

[← Back to main README](../README.md)

The prototype is based on affordable modules connected to a small controller. This document explains what each part does. It does not prescribe a wiring configuration.

<img src="../assets/paper-figures/prototype-hardware.jpeg" alt="Original breadboard prototype shown in Figure 2 of the manuscript" width="420">

*Figure 2 of the supplied project manuscript: the assembled hardware prototype.*

## Parts list

| Part (as reported) | Purpose | Logical interface / design note |
| --- | --- | --- |
| MAX30100 | Estimates pulse and blood oxygen saturation | I²C |
| DS18B20 | Measures temperature | Digital temperature input |
| AD8232 | Acquires an ECG signal | Analog signal and lead-status lines |
| DHT11 | Measures room temperature and humidity | Digital input |
| NodeMCU ESP8266 / R3 board | Collects data, manages output and network connection | Exact board/roles need confirmation |
| 16×2 I²C LCD | Shows readings at the kiosk | LCD address 0x27 is reported |
| Buzzer | Provides local event indication | Digital control; driver circuit not verified |
| 12 V adapter and buck converters | Provide regulated power | Exact board/sensor ratings and protection need verification |
| Blood pressure subsystem | Reported in the results | Model, method, calibration and connection details not provided |

## Before reproducing the prototype

The manuscript lists Arduino-style pins (including A4/A5), while also referring to a NodeMCU ESP8266. Its diagram and hardware section mention an R3-style board. These assignments should not be copied onto another microcontroller. Board pinouts, logic levels, power limits and isolation requirements depend on the actual modules and controller.

1. Confirm the exact board model(s), module versions and sensor roles with the authors.
2. Recover the original firmware and checked schematic.
3. Review the power supply, signal ranges and test setup with a qualified engineer.
4. Use an appropriate non-human bench test setup; the supplied project materials do not establish safety for human-connected electronics.
5. Record versions, configuration and measured test results before publishing a reproducible build guide.

No GPIO map or electrical assembly instructions are claimed to be verified in this repository. Start with the offline [interactive demo](../demo/index.html) instead.

## Cost

The introduction/abstract reports approximately **3,500 BDT (about USD 35 as stated in the paper)**. Section V-H instead mentions USD 40–50. There is no itemized bill of materials in the supplied paper. Treat the figures as reported estimates, not a current market quote or an independently checked cost.

## Original circuit figure

[View the extracted circuit illustration](../assets/paper-figures/original-circuit.png). It is retained as a manuscript figure, not an approved clinical design or wiring guide.
