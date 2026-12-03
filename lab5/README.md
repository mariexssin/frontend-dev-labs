# Лабораторна робота №5. Асинхронні дані та GAS API (CP5)

React SPA «Світлофор» із синхронізацією стану між пам'яттю клієнта (`TrafficLightsProvider`) та Google Sheets через Google Apps Script Web App (`gas/Code.gs`).

## Реалізована логіка та архітектура

* **Серверне сховище та GAS (`gas/Code.gs`)**: аркуш `TRAFFIC_LIGHTS` (`id`, `current_signal`), конфігурація через `ScriptProperties` (`DB_SPREADSHEET_ID`), обробники `doGet` (`action=list`) та `doPost` (`action=updateState`) зі стабільною JSON-обгорткою `{ ok, data, error }`.
* **Межа доступу до API (`src/api/trafficLightsApi.js`)**: ізолює URL `/exec`, `fetch`-запити (`GET` та `POST` із `text/plain;charset=utf-8`) і перевірку `payload.ok`.
* **Асинхронні стани та явне збереження (`TrafficLightsContext.jsx`)**:
  * початкове завантаження (`idle | loading | success | error`) із кнопкою «Повторити» при збої;
  * одночасне виведення трьох світлофорів (`main`, `second`, `third`) та спільне перемикання їхньої орієнтації однією кнопкою;
  * явне збереження кнопкою «Зберегти поточний сигнал» (автоматичний таймер не робить `POST` на кожному кроці).