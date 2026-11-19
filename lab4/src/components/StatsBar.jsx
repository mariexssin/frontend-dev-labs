import React from 'react';
import './StatsBar.css';

function StatsBar({
  counts,
  totalClicks,
  currentSignal,
  orientation,
  isAutomatic,
  onToggleOrientation,
  onStartAuto,
  onStopAuto,
  readOnly = false,
}) {
  return (
    <div className="stats-bar">
      <div className="stats-bar__row">
        <div className="stats-bar__item">
          <span className="stats-bar__label">Червоний:</span>
          <span className="stats-bar__value stats-bar__value--red">{counts.red}</span>
        </div>

        <div className="stats-bar__item">
          <span className="stats-bar__label">Жовтий:</span>
          <span className="stats-bar__value stats-bar__value--yellow">{counts.yellow}</span>
        </div>

        <div className="stats-bar__item">
          <span className="stats-bar__label">Зелений:</span>
          <span className="stats-bar__value stats-bar__value--green">{counts.green}</span>
        </div>

        <div className="stats-bar__divider"></div>

        <div className="stats-bar__item">
          <span className="stats-bar__label">Ручних кліків:</span>
          <span className="stats-bar__value">{totalClicks}</span>
        </div>

        <div className="stats-bar__item">
          <span className="stats-bar__label">Сигнал:</span>
          <span className={`stats-bar__value stats-bar__value--${currentSignal}`}>
            {currentSignal}
          </span>
        </div>
      </div>

      {readOnly ? (
        <div className="stats-bar__row">
          <div className="stats-bar__item">
            <span className="stats-bar__label">Режим:</span>
            <span className="stats-bar__value">
              {isAutomatic ? 'Автоматичний' : 'Ручний'}
            </span>
          </div>

          <div className="stats-bar__divider"></div>

          <div className="stats-bar__item">
            <span className="stats-bar__label">Орієнтація:</span>
            <span className="stats-bar__value">
              {orientation === 'vertical' ? 'Вертикальна' : 'Горизонтальна'}
            </span>
          </div>
        </div>
      ) : (
        <div className="stats-bar__controls">
          <button
            type="button"
            className="stats-bar__btn stats-bar__btn--start"
            onClick={onStartAuto}
            disabled={isAutomatic}
          >
            Запустити
          </button>

          <button
            type="button"
            className="stats-bar__btn stats-bar__btn--stop"
            onClick={onStopAuto}
            disabled={!isAutomatic}
          >
            Зупинити
          </button>

          <button
            type="button"
            className="stats-bar__btn"
            onClick={onToggleOrientation}
          >
            Орієнтація: {orientation === 'vertical' ? 'Вертикальна' : 'Горизонтальна'}
          </button>
        </div>
      )}
    </div>
  );
}

export default StatsBar;