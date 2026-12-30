export const TYPE_STYLES = {
  grass: { bg: '#DCFCE7', text: '#166534', tint: '#F0FDF4' },
  fire: { bg: '#FEE2E2', text: '#991B1B', tint: '#FEF2F2' },
  water: { bg: '#DBEAFE', text: '#1E40AF', tint: '#EFF6FF' },
  electric: { bg: '#FEF9C3', text: '#854D0E', tint: '#FEFCE8' },
  psychic: { bg: '#F3E8FF', text: '#6B21A8', tint: '#FAF5FF' },
  poison: { bg: '#EDE9FE', text: '#5B21B6', tint: '#F5F3FF' },
  normal: { bg: '#F1F5F9', text: '#334155', tint: '#F8FAFC' },
  ghost: { bg: '#E0E7FF', text: '#312E81', tint: '#EEF2FF' },
  bug: { bg: '#ECFCCB', text: '#3F6212', tint: '#F7FEE7' },
  ground: { bg: '#FEF3C7', text: '#92400E', tint: '#FFFBEB' },
  fairy: { bg: '#FCE7F3', text: '#9D174D', tint: '#FDF2F8' },
  fighting: { bg: '#FFEDD5', text: '#9A3412', tint: '#FFF7ED' },
  rock: { bg: '#E7E5E4', text: '#44403C', tint: '#F5F5F4' },
  ice: { bg: '#CFFAFE', text: '#155E75', tint: '#ECFEFF' },
  dragon: { bg: '#E0E7FF', text: '#3730A3', tint: '#EEF2FF' },
  flying: { bg: '#E0F2FE', text: '#075985', tint: '#F0F9FF' },
  steel: { bg: '#E2E8F0', text: '#334155', tint: '#F1F5F9' },
  dark: { bg: '#D6D3D1', text: '#1C1917', tint: '#E7E5E4' },
};

export function getTypeStyle(type) {
  return TYPE_STYLES[type] || TYPE_STYLES.normal;
}

export function formatDexId(id) {
  return `#${String(id).padStart(3, '0')}`;
}

export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export const STAT_META = {
  hp: { label: 'HP', color: '#16A34A' },
  attack: { label: 'ATK', color: '#DC2626' },
  defense: { label: 'DEF', color: '#2563EB' },
  'special-attack': { label: 'SP.A', color: '#9333EA' },
  'special-defense': { label: 'SP.D', color: '#0D9488' },
  speed: { label: 'SPD', color: '#D97706' },
};
