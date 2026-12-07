import React from 'react';
import TrafficLights from '../components/TrafficLights';
import { useTrafficLights } from '../context/TrafficLightsContext';

const LIGHT_TITLES = {
  main: 'Світлофор #1',
  second: 'Світлофор #2',
  third: 'Світлофор #3',
};

function TrafficLightPage() {
  const {
    lightIds,
    lights,
    cycle,
    loadStatus,
    loadError,
    selectSignal,
    toggleOrientation,
    toggleAllOrientations,
    startAutomatic,
    stopAutomatic,
    reloadTrafficLights,
    saveSignal,
  } = useTrafficLights();

  return (
    <div>
      <h1>Керування світлофорами</h1>

      {loadStatus === 'loading' && (
        <div className="status-banner status-banner--loading">
          Завантаження даних світлофорів…
        </div>
      )}

      {loadStatus === 'error' && (
        <div className="status-banner status-banner--error">
          <p>Не вдалося завантажити збережений серверний стан. ({loadError})</p>
          <button
            type="button"
            className="stats-bar__btn"
            onClick={reloadTrafficLights}
          >
            Повторити
          </button>
        </div>
      )}

      {loadStatus !== 'loading' && (
        <>
          <div className="rotate-all-bar">
            <button
              type="button"
              className="stats-bar__btn"
              onClick={toggleAllOrientations}
            >
              Змінити розташування всіх 3 світлофорів
            </button>
          </div>

          <div className="lights-grid">
            {lightIds.map((id) => {
              const item = lights[id];
              const currentSignal = cycle[item.phaseIndex];
              const totalClicks =
                item.counts.red + item.counts.yellow + item.counts.green;

              return (
                <div key={id} className="light-card">
                  <h3>{LIGHT_TITLES[id]}</h3>

                  <TrafficLights
                    currentSignal={currentSignal}
                    counts={item.counts}
                    totalClicks={totalClicks}
                    orientation={item.orientation}
                    isAutomatic={item.isAutomatic}
                    onSelectColor={(color) => selectSignal(id, color)}
                    onToggleOrientation={() => toggleOrientation(id)}
                    onStartAuto={() => startAutomatic(id)}
                    onStopAuto={() => stopAutomatic(id)}
                  />

                  <div className="server-panel">
                    <div className="server-panel__info">
                      <span>
                        На сервері: <strong>{item.savedSignal ?? '—'}</strong>
                      </span>
                      <span>
                        У пам&apos;яті: <strong>{currentSignal}</strong>
                      </span>
                    </div>

                    <button
                      type="button"
                      className="primary-link-btn save-btn"
                      onClick={() => saveSignal(id)}
                      disabled={item.saveStatus === 'loading'}
                    >
                      {item.saveStatus === 'loading'
                        ? 'Збереження…'
                        : 'Зберегти поточний сигнал'}
                    </button>

                    {item.saveStatus === 'success' && (
                      <p className="server-panel__msg server-panel__msg--success">
                        Збережено: {item.savedSignal}
                      </p>
                    )}

                    {item.saveStatus === 'error' && (
                      <p className="server-panel__msg server-panel__msg--error">
                        Помилка: {item.saveError}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default TrafficLightPage;