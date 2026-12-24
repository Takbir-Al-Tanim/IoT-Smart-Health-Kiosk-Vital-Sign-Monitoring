# Evaluation and results

[← Back to main README](../README.md)

The original manuscript reports bench-level comparisons with commercial reference devices. These are **reported research results**, not newly performed experiments, independently verified claims, or clinical validation.

## Reported summary

| Measurement or metric | Reported result | How to interpret it |
| --- | --- | --- |
| Body temperature | ±0.3 °C mean error (as described) | Reference thermometer comparison; no full sample data provided |
| Blood oxygen saturation | 97.5% mean accuracy | Paper-reported figure; accuracy definition not specified in detail |
| Pulse rate | 96.8% accuracy | Paper-reported figure; accuracy definition not specified in detail |
| Single-lead ECG | Consistent waveform patterns reported | No raw recordings or formal diagnostic metrics provided |
| Room temperature | ±1 °C | DHT11 comparison as reported |
| Room humidity | ±2% RH | DHT11 comparison as reported |
| Acquisition and cloud upload | 2.1 seconds on average | Reported system response measure; network/test conditions incompletely documented |
| Wi-Fi packet loss | Less than 3% | Reported test result, not a universal reliability guarantee |
| Power | Approximately 3.8 W | Reported consumption; method and measured runtime evidence unavailable |
| Blood pressure | Sample chart shown (Figure 10) | No numerical validation summary or sensor specification supplied |

The manuscript also refers to continuous operation exceeding 10 hours with a 12 V, 5 A power source. A power supply's ampere rating is not an energy capacity or battery runtime; the available paper does not establish how this runtime was measured.

## Actual printed sample comparisons

![Five paired sample comparisons from the manuscript](../assets/sample-results.png)

The CSV in [data/](../data/README.md) reproduces the five reference/kiosk pairs in each of Tables I, II and III, for a total of **15 paired rows**. The manuscript states that 30 test samples per parameter were recorded; the complete measurements were not supplied.

As a simple check on the printed examples only, the mean absolute differences are:

- Body temperature: **0.16 °C**.
- SpO₂: **0.8 percentage points**.
- Pulse rate: **1.0 bpm**.

These calculations do not establish the accuracy for the full reported tests. No confidence intervals, subject-level outcomes, independent replication, or clinical performance claims are added here.

## Limitations and next steps

- Obtain the full paired dataset with appropriate permission and privacy protections.
- Document test conditions, calibration, sampling rates, reference devices, and calculation methods.
- Resolve differences in the manuscript's description of power, pin assignments, board, and IoT platform.
- Establish device safety, reliability and clinical validation before considering healthcare use.
- Investigate missing blood pressure implementation details and assess limitations of the single-lead ECG signal.

See [the data README](../data/README.md) for provenance.
