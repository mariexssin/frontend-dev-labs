import React from 'react';
import StatsBar from '../components/StatsBar';
import { useTrafficLights } from '../context/TrafficLightsContext';

const LIGHT_TITLES = {
  main: 'Світлофор #1',
  second: 'Світлофор #2',
  third: 'Світлофор #3',
};

function StatsPage() {
  const {
    lightIds,
    lights,
    cycle,
    loadStatus,
    reloadTrafficLights,
  } = useTrafficLights();

  return (
    <div>
      <h1>Статистика роботи всіх 3 світлофорів</h1>
      <p className="page-description">
        Актуальні лічильники, поточна фаза, режим роботи та збережений на сервері сигнал для кожного світлофора.
      </p>

      {loadStatus === 'loading' && (
        <div className="status-banner status-banner--loading">
          Завантаження даних світлофорів…
        </div>
      )}

      {loadStatus === 'error' && (
        <div className="status-banner status-banner--error">
          <p>Не вдалося завантажити збережений серверний стан.</p>
          <button
            type="button"
            className="stats-bar__btn"
            onClick={reloadTrafficLights}
          >
            Повторити
          </button>
        </div>
      )}

      <div className="stats-list">
        {lightIds.map((id) => {
          const item = lights[id];
          const currentSignal = cycle[item.phaseIndex];
          const totalClicks =
            item.counts.red + item.counts.yellow + item.counts.green;

          return (
            <div key={id} className="light-card">
              <h3>
                {LIGHT_TITLES[id]} — на сервері:{' '}
                <span className={`stats-bar__value--${item.savedSignal || 'red'}`}>
                  {item.savedSignal ?? '—'}
                </span>
              </h3>
              <StatsBar
                counts={item.counts}
                totalClicks={totalClicks}
                currentSignal={currentSignal}
                orientation={item.orientation}
                isAutomatic={item.isAutomatic}
                readOnly
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StatsPage;