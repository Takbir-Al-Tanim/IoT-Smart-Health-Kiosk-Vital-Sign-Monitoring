# Data and privacy design notes

[← Back to main README](../README.md)

This repository's demonstration never calls a cloud service and does not ask for personal information. Samples are generated in the browser and kept in memory. Reset clears the demo's history. CSV download contains synthetic values only.

## Illustrative data fields

See [the example JSON](../data/synthetic-example.json).

| Field | Meaning in the demo |
| --- | --- |
| id | Incrementing synthetic sample number; not a person ID |
| bodyTempC | Illustrative body-temperature value in Celsius |
| spo2Percent | Illustrative oxygen percentage |
| pulseBpm | Illustrative pulse value in beats per minute |
| roomTempC | Illustrative room temperature in Celsius |
| humidityPercent | Illustrative relative humidity |
| testEvent | Whether a manually triggered demo event was included |

## Production research questions (not implemented here)

The paper describes cloud data transfer and secure storage, but no network configuration, access control, encryption verification or retention policy was supplied. For a future real system, determine how permissions, consent, authentication, transfer security, data retention, deletion, audit logging and offline handling should work. Have responsible project owners and appropriate experts review privacy and device safety before testing with real health information.

Do not upload real patient data, API keys, Wi-Fi passwords, tokens, or private documents to a public repository.
