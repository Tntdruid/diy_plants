import { afterEach, describe, expect, it } from 'vitest';
import { DiyPlantsCard } from '../src/diy-plants-card';
import { relativeTime, translatedMeasurementStatus } from '../src/localize';
import { tooltipPosition } from '../src/model';

const viewport = { width: 400, height: 600 };
const size = { width: 200, height: 80 };

async function createCard(): Promise<DiyPlantsCard> {
  const card = new DiyPlantsCard();
  card.setConfig({ type: 'custom:diy-plants-card', entity: 'sensor.plant_health' });
  card.hass = {
    locale: { language: 'da' },
    states: {
      'sensor.plant_health': {
        entity_id: 'sensor.plant_health',
        state: 'ok',
        attributes: { measurements: { moisture: { value: 27, status: 'ok', source_entity: 'sensor.soil' } } },
      },
      'sensor.soil': {
        entity_id: 'sensor.soil',
        state: '27',
        last_changed: new Date().toISOString(),
        attributes: { friendly_name: 'Plante 1 fugtighed' },
      },
    },
  } as never;
  document.body.append(card);
  await card.updateComplete;
  return card;
}

afterEach(() => document.body.replaceChildren());

describe('live updates', () => {
  it('renders again when Home Assistant sends new states', async () => {
    const card = await createCard();
    const states = structuredClone(card.hass!.states) as Record<string, any>;
    states['sensor.plant_health'].attributes.measurements.moisture.value = 55;
    card.hass = { ...card.hass!, states };
    await card.updateComplete;
    expect(card.renderRoot.querySelector('.value')?.textContent).toContain('55');
  });
});

describe('measurement tooltip', () => {
  it('replaces the native title and follows the pointer', async () => {
    const card = await createCard();
    const tile = card.renderRoot.querySelector('.measurement')!;
    expect(tile.hasAttribute('title')).toBe(false);
    expect(card.renderRoot.querySelector('.tooltip')).toBeNull();

    tile.dispatchEvent(new Event('pointerenter'));
    await card.updateComplete;
    const content = card.renderRoot.querySelector('.tooltip')?.textContent;
    for (const part of ['Jordfugtighed', 'OK', 'Plante 1 fugtighed', 'sensor.soil', 'Ændret']) expect(content).toContain(part);

    tile.dispatchEvent(new Event('pointerleave'));
    await card.updateComplete;
    expect(card.renderRoot.querySelector('.tooltip')).toBeNull();
  });

  it('stays inside the viewport', () => {
    expect(tooltipPosition({ left: 100, top: 300, bottom: 400, width: 200 }, size, viewport)).toEqual({ left: 100, top: 212 });
    expect(tooltipPosition({ left: 0, top: 20, bottom: 120, width: 100 }, size, viewport)).toEqual({ left: 8, top: 128 });
    expect(tooltipPosition({ left: 300, top: 300, bottom: 400, width: 100 }, size, viewport).left).toBe(192);
  });

  it('describes status and age', () => {
    const now = Date.parse('2026-01-02T12:00:00Z');
    expect(translatedMeasurementStatus('low', 'bad', 'da')).toBe('For lav');
    expect(translatedMeasurementStatus('stale', 'unavailable', 'en')).toBe('Sensor not updating');
    expect(relativeTime('2026-01-02T11:55:00Z', 'en', now)).toBe('5 minutes ago');
    expect(relativeTime('2026-01-02T09:00:00Z', 'en', now)).toBe('3 hours ago');
    expect(relativeTime(undefined, 'en', now)).toBeUndefined();
  });
});
