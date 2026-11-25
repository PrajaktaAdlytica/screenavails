export function readLocal(key, fallback) {
  try {
    return JSON.parse(window.localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeLocal(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Browser storage may be disabled. The current session still works.
  }
}

const eventFields = {
  offer_view: ['module', 'surface'],
  demo_start: ['surface'],
  reviewer_interaction: ['action'],
  pilot_cta: ['surface', 'module'],
  feedback_open: ['surface'],
};

export function recordEvent(event, details = {}) {
  const allowed = eventFields[event];
  if (!allowed) return;
  const properties = Object.fromEntries(allowed.filter(key => typeof details[key] === 'string').map(key => [key, details[key]]));
  const previous = readLocal('screenavails:events', []);
  writeLocal('screenavails:events', [...previous.slice(-99), { event, ...properties }]);
}
