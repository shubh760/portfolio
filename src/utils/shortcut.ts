const isApple = /Mac|iPhone|iPad/.test(navigator.userAgent);

export const shortcutLabel = isApple ? '⌘K' : 'Ctrl K';
