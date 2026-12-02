// The fading ink: a per-word countdown driven by requestAnimationFrame.
// It reports the fraction of time left for the bar and fires once at zero.

export function createCountdown(seconds, onTick, onExpire) {
  let remaining = seconds;
  let frame = 0;
  let lastStamp = 0;
  let running = false;

  function step(stamp) {
    if (!running) return;
    if (lastStamp) remaining -= (stamp - lastStamp) / 1000;
    lastStamp = stamp;
    if (remaining <= 0) {
      remaining = 0;
      running = false;
      onTick(0, 0);
      onExpire();
      return;
    }
    onTick(remaining / seconds, remaining);
    frame = requestAnimationFrame(step);
  }

  return {
    start() {
      running = true;
      lastStamp = 0;
      frame = requestAnimationFrame(step);
    },
    stop() {
      running = false;
      cancelAnimationFrame(frame);
    },
    dock(secondsToRemove) {
      remaining = Math.max(0.1, remaining - secondsToRemove);
    },
    secondsLeft() {
      return remaining;
    },
  };
}
