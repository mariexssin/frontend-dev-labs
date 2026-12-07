import React from 'react';
import TrafficLights from '../components/TrafficLights';
import F1TrafficLight from '../components/F1TrafficLight';
import { useTrafficLights } from '../context/TrafficLightsContext';

const SIGNAL_LABELS = {
  red: 'Червоний (рух заборонено)',
  yellow: 'Жовтий (увага)',
  green: 'Зелений (рух дозволено)',
};

function F1TrafficLightPage() {
  const {
    lights,
    cycle,
    f1Signal,
    isF1Blocked,
    selectSignal,
    toggleOrientation,
    startAutomatic,
    stopAutomatic,
    toggleF1Signal,
  } = useTrafficLights();

  const mainLight = lights.main;
  const autoSignal = cycle[mainLight.phaseIndex];
  const totalClicks =
    mainLight.counts.red + mainLight.counts.yellow + mainLight.counts.green;

  return (
    <div>
      <h1>Світлофор F1 та синхронізація</h1>
      <p className="page-description">
        Світлофор Формули-1 перемикається автоматично кожні 10 секунд або вручну,
        але примусово переходить у стан «Стоп», коли автомобільний світлофор зелений.
      </p>

      <div className="f1-sync-grid">
        <div className="light-card">
          <h3>Автомобільний світлофор</h3>
          <p className="light-card__meta">
            Поточний стан: <strong>{SIGNAL_LABELS[autoSignal]}</strong>
          </p>

          <TrafficLights
            currentSignal={autoSignal}
            counts={mainLight.counts}
            totalClicks={totalClicks}
            orientation={mainLight.orientation}
            isAutomatic={mainLight.isAutomatic}
            onSelectColor={(color) => selectSignal('main', color)}
            onToggleOrientation={() => toggleOrientation('main')}
            onStartAuto={() => startAutomatic('main')}
            onStopAuto={() => stopAutomatic('main')}
          />
        </div>

        <div className="light-card">
          <h3>Світлофор Формули-1</h3>
          <p className="light-card__meta">
            Поточний стан F1: <strong>{f1Signal === 'stop' ? 'Стоп' : 'Старт'}</strong>
          </p>

          <F1TrafficLight status={f1Signal} />

          <button
            type="button"
            className="primary-link-btn save-btn"
            onClick={toggleF1Signal}
            disabled={isF1Blocked}
          >
            {f1Signal === 'stop'
              ? 'Перемкнути F1 на «Старт»'
              : 'Перемкнути F1 на «Стоп»'}
          </button>

          {isF1Blocked && (
            <p className="server-panel__msg server-panel__msg--error">
              Не можна змінювати, коли авто-світлофор зелений
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default F1TrafficLightPage;