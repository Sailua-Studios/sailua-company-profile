// Adjust rendering cost only. Motion preferences and controls remain independent.
export const compact = Boolean(navigator.connection?.saveData ||
  navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4 ||
  matchMedia('(pointer: coarse)').matches)
