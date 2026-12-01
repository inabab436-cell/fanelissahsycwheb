export function followPosition(viewWidth: number, viewHeight: number, worldWidth: number, worldHeight: number, scale: number, x: number, y: number) {
  return {
    x: Math.min(0, Math.max(viewWidth - worldWidth * scale, viewWidth / 2 - worldWidth * x / 100 * scale)),
    y: Math.min(0, Math.max(viewHeight - worldHeight * scale, viewHeight / 2 - worldHeight * y / 100 * scale)),
  };
}

export function floorPoint(clientX: number, clientY: number, rect: { left: number; top: number; width: number; height: number }) {
  return { x: Math.max(2, Math.min(98, (clientX - rect.left) / rect.width * 100)), y: Math.max(59, Math.min(96, (clientY - rect.top) / rect.height * 100)) };
}