/** Íconos de línea (viewBox 24×24) para el menú lateral, como listas de trazos `d`. */
const circle = (cx: number, cy: number, r: number): string =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

export const NAV_ICONS: Record<string, readonly string[]> = {
  home: ['M3 10.5 12 3l9 7.5', 'M5 9.5V21h14V9.5', 'M10 21v-6h4v6'],
  skills: ['m8 8-4 4 4 4', 'm16 8 4 4-4 4', 'm14 5-4 14'],
  education: ['M2 9.5 12 4.5l10 5-10 5-10-5z', 'M6 11.5v5c3.5 2.6 8.5 2.6 12 0v-5', 'M22 9.5v5.5'],
  experience: ['M3 8h18v12H3z', 'M8.5 8V5h7v3', 'M3 13.5h18'],
  projects: ['M4 4h7v7H4z', 'M13 4h7v7h-7z', 'M4 13h7v7H4z', 'M13 13h7v7h-7z'],
  contact: ['M3 5h18v14H3z', 'm3 6.5 9 7 9-7'],
  cybersecurity: ['M12 3 4.5 6v6c0 4.4 3.2 7.9 7.5 9 4.3-1.1 7.5-4.6 7.5-9V6L12 3z', 'm9 12 2 2 4-4'],
  gpon: [
    circle(12, 4.5, 2),
    'M12 6.5V11',
    'M12 11 5 17',
    'M12 11v6',
    'M12 11l7 6',
    circle(5, 19, 2),
    circle(12, 19, 2),
    circle(19, 19, 2)
  ],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  close: ['M6 6l12 12', 'M18 6 6 18']
};
