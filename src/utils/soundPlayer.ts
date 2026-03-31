// Simple sound player utility for XP Dev Portfolio.
// Loads short UI sounds (click, open, close, minimize, startup).
// NOTE: Sounds are optional; this utility should fail gracefully.

const SOUND_PATHS: Record<string, string> = {
  click: "/assets/sounds/click.mp3",
  open: "/assets/sounds/open.mp3",
  close: "/assets/sounds/close.mp3",
  minimize: "/assets/sounds/minimize.mp3",
  startup: "/assets/sounds/startup.mp3",
};

const soundCache: Map<string, HTMLAudioElement> = new Map();

function getAudio(name: string): HTMLAudioElement | null {
  const key = name.toLowerCase();
  const path = SOUND_PATHS[key];
  if (!path) return null;

  let audio = soundCache.get(key);
  if (!audio) {
    audio = new Audio(path);
    soundCache.set(key, audio);
  }

  return audio;
}

/**
 * Play a short UI sound by name.
 * Fails silently if audio is not supported or file missing.
 */
export function playSound(name: string): void {
  try {
    const audio = getAudio(name);
    if (!audio) return;

    // Clone node so overlapping sounds are allowed.
    const clone = audio.cloneNode(true) as HTMLAudioElement;
    void clone.play().catch((error) => {
      // Ignore autoplay / user-gesture restrictions.
      console.warn("Sound playback failed", error);
    });
  } catch (error) {
    console.warn("playSound error", error);
  }
}

// TODO: Add a global sound on/off toggle stored in localStorage
// and check that flag before playing sounds.
// TODO: Expose helpers like playClick(), playOpen(), etc. if needed.
