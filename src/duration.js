function formatDuration(seconds) {
  if (typeof seconds !== 'number') {
    throw new TypeError('seconds must be a number');
  }

  if (!Number.isFinite(seconds) || Number.isNaN(seconds) || seconds < 0) {
    throw new RangeError('seconds must be a non-negative finite number');
  }

  const totalSeconds = Math.floor(seconds);

  if (totalSeconds === 0) {
    return '0s';
  }

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;

  const parts = [];

  if (hours > 0) {
    parts.push(`${hours}h`);
  }

  if (minutes > 0) {
    parts.push(`${minutes}m`);
  }

  if (remainingSeconds > 0) {
    parts.push(`${remainingSeconds}s`);
  }

  return parts.join(' ');
}

module.exports = {
  formatDuration,
};
