import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { listTrafficLights, updateTrafficLightState } from '../api/trafficLightsApi';

const CYCLE = ['red', 'yellow', 'green', 'yellow'];
const INTERVAL_MS = 1500;
const F1_INTERVAL_MS = 10000;
const LIGHT_IDS = ['main', 'second', 'third'];

function signalToPhaseIndex(signal) {
  const idx = CYCLE.indexOf(signal);
  return idx !== -1 ? idx : 0;
}

const INITIAL_LIGHTS_STATE = {
  main: {
    phaseIndex: 0,
    isAutomatic: false,
    counts: { red: 0, yellow: 0, green: 0 },
    orientation: 'horizontal',
    savedSignal: null,
    saveStatus: 'idle',
    saveError: null,
  },
  second: {
    phaseIndex: 1,
    isAutomatic: false,
    counts: { red: 0, yellow: 0, green: 0 },
    orientation: 'vertical',
    savedSignal: null,
    saveStatus: 'idle',
    saveError: null,
  },
  third: {
    phaseIndex: 2,
    isAutomatic: false,
    counts: { red: 0, yellow: 0, green: 0 },
    orientation: 'vertical',
    savedSignal: null,
    saveStatus: 'idle',
    saveError: null,
  },
};

const TrafficLightsContext = createContext(null);

export function TrafficLightsProvider({ children }) {
  const [lights, setLights] = useState(INITIAL_LIGHTS_STATE);
  const [loadStatus, setLoadStatus] = useState('idle');
  const [loadError, setLoadError] = useState(null);
  const [f1Signal, setF1Signal] = useState('stop');

  const mainCurrentSignal = CYCLE[lights.main.phaseIndex];
  const isF1Blocked = mainCurrentSignal === 'green';

  useEffect(() => {
    if (isF1Blocked) {
      setF1Signal('stop');
    }
  }, [isF1Blocked]);

  useEffect(() => {
    if (isF1Blocked) {
      return;
    }

    const f1TimerId = setInterval(() => {
      setF1Signal((prev) => (prev === 'stop' ? 'start' : 'stop'));
    }, F1_INTERVAL_MS);

    return () => clearInterval(f1TimerId);
  }, [isF1Blocked]);

  const toggleF1Signal = () => {
    if (isF1Blocked) return;
    setF1Signal((prev) => (prev === 'stop' ? 'start' : 'stop'));
  };

  const reloadTrafficLights = useCallback(async () => {
    setLoadStatus('loading');
    setLoadError(null);
    try {
      const serverList = await listTrafficLights();
      setLights((prev) => {
        const next = { ...prev };
        serverList.forEach((item) => {
          if (next[item.id]) {
            next[item.id] = {
              ...next[item.id],
              savedSignal: item.currentSignal,
              phaseIndex: signalToPhaseIndex(item.currentSignal),
            };
          }
        });
        return next;
      });
      setLoadStatus('success');
    } catch (err) {
      setLoadError(err.message || 'Не вдалося завантажити збережений серверний стан.');
      setLoadStatus('error');
    }
  }, []);

  useEffect(() => {
    reloadTrafficLights();
  }, [reloadTrafficLights]);

  const anyAutomatic = LIGHT_IDS.some((id) => lights[id].isAutomatic);

  useEffect(() => {
    if (!anyAutomatic) {
      return;
    }

    const timerId = setInterval(() => {
      setLights((prev) => {
        const next = { ...prev };
        LIGHT_IDS.forEach((id) => {
          if (next[id].isAutomatic) {
            next[id] = {
              ...next[id],
              phaseIndex: (next[id].phaseIndex + 1) % CYCLE.length,
            };
          }
        });
        return next;
      });
    }, INTERVAL_MS);

    return () => clearInterval(timerId);
  }, [anyAutomatic]);

  const selectSignal = (id, color) => {
    setLights((prev) => {
      const target = prev[id];
      if (!target || target.isAutomatic) return prev;

      return {
        ...prev,
        [id]: {
          ...target,
          phaseIndex: CYCLE.indexOf(color),
          counts: {
            ...target.counts,
            [color]: target.counts[color] + 1,
          },
          saveStatus: target.saveStatus !== 'idle' ? 'idle' : target.saveStatus,
          saveError: target.saveStatus !== 'idle' ? null : target.saveError,
        },
      };
    });
  };

  const toggleOrientation = (id) => {
    setLights((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        orientation: prev[id].orientation === 'vertical' ? 'horizontal' : 'vertical',
      },
    }));
  };

  const toggleAllOrientations = () => {
    setLights((prev) => {
      const next = { ...prev };
      LIGHT_IDS.forEach((id) => {
        next[id] = {
          ...next[id],
          orientation: next[id].orientation === 'vertical' ? 'horizontal' : 'vertical',
        };
      });
      return next;
    });
  };

  const startAutomatic = (id) => {
    setLights((prev) => ({
      ...prev,
      [id]: { ...prev[id], isAutomatic: true },
    }));
  };

  const stopAutomatic = (id) => {
    setLights((prev) => ({
      ...prev,
      [id]: { ...prev[id], isAutomatic: false },
    }));
  };

  const saveSignal = async (id) => {
    const signalToSave = CYCLE[lights[id].phaseIndex];
    setLights((prev) => ({
      ...prev,
      [id]: { ...prev[id], saveStatus: 'loading', saveError: null },
    }));

    try {
      const updated = await updateTrafficLightState(id, signalToSave);
      setLights((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          savedSignal: updated.currentSignal,
          saveStatus: 'success',
        },
      }));
    } catch (err) {
      setLights((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          saveStatus: 'error',
          saveError: err.message || 'Не вдалося зберегти поточний сигнал на сервері.',
        },
      }));
    }
  };

  const value = {
    lightIds: LIGHT_IDS,
    lights,
    cycle: CYCLE,
    loadStatus,
    loadError,
    f1Signal,
    isF1Blocked,
    selectSignal,
    toggleOrientation,
    toggleAllOrientations,
    startAutomatic,
    stopAutomatic,
    reloadTrafficLights,
    saveSignal,
    toggleF1Signal,
  };

  return (
    <TrafficLightsContext.Provider value={value}>
      {children}
    </TrafficLightsContext.Provider>
  );
}

export function useTrafficLights() {
  const context = useContext(TrafficLightsContext);
  if (!context) {
    throw new Error('useTrafficLights має використовуватися всередині TrafficLightsProvider');
  }
  return context;
}