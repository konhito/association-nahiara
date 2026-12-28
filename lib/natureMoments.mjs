export const natureMomentsPath = '/nature-moments';
export const natureMomentsTitle = 'The 4 Important Moments of Nature';

const labels = {
  es: 'Los 4 momentos importantes de la naturaleza',
  de: 'Die 4 wichtigen Momente der Natur',
  fr: 'Les 4 moments importants de la nature',
  it: 'I 4 momenti importanti della natura',
  zh: '大自然的四个重要时刻',
};

export function natureMomentsLabel(locale) {
  return labels[locale] || natureMomentsTitle;
}

export function natureMomentsAvailable() {
  return process.env.NODE_ENV === 'development' || process.env.NATURE_MOMENTS_PUBLIC === 'true';
}
