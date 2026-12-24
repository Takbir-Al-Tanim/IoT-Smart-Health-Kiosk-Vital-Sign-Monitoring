# Try the interactive demo

[← Back to main README](../README.md)

The simulation explains the system without hardware, a real internet connection, a database, or API keys. The displayed values are synthetic.

## Run on your computer

Open [demo/index.html](../demo/index.html) in Chrome, Firefox, Edge or Safari. If you prefer a local web server, from the repo root run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/demo/`.

## What you can do

1. Select **Play demo** to run a cycle automatically, or **Next step** to move one stage at a time.
2. Wait for the Display step. The virtual LCD and sensor tiles show the latest synthetic sample.
3. Switch **Wi-Fi** off before Transfer. The demo skips the virtual upload; the local sample remains visible. Reconnecting sends subsequent samples, not queued older samples.
4. Select **Trigger** to queue a manual test event for the next Display step. The status indicator represents the virtual buzzer; it makes no sound and does not evaluate medical readings.
5. Complete the Review step. Delivered samples appear in the history table and pulse trend.
6. Select **Export CSV** to save up to 80 retained samples that reached the virtual dashboard.
7. Select **Reset** to clear the simulation and return to its initial settings.

The ECG-like line is a stylized diagram, not a recorded ECG signal. Blood pressure is shown as “Not modeled” because the paper does not identify the measurement subsystem.

## Implementation

- `index.html`: accessible layout and controls.
- `style.css`: responsive visual presentation, with reduced-motion support.
- `simulator.js`: deterministic state machine, sample model, virtual connectivity and CSV export.
- `app.js`: DOM interaction, canvas illustrations and history table.

The simulator is a new educational artifact created for this repository. It is not the original embedded firmware.

## Developer checks

Run the simulation tests from the repo root with Node.js 18 or later:

```bash
node --test tests/simulator.test.js
node --check demo/app.js
```

No package installation is required.
