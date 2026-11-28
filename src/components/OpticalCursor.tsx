interface OpticalCursorProps {
  accentHex?: string;
  darkroomMode?: boolean;
}

/**
 * Disabled floating dot overlay so a stray cursor dot never lingers on the viewport
 * when the pointer moves between the app iframe and surrounding browser panels.
 */
export function OpticalCursor(_props: OpticalCursorProps) {
  return null;
}
