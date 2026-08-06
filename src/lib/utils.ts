import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// 커스텀 radius 토큰(rounded-card/field)을 twMerge에 등록해 병합 시 클래스가 잘못 드롭되지 않게 한다.
const twMerge = extendTailwindMerge({
  extend: { classGroups: { rounded: [{ rounded: ['card', 'field'] }] } },
});

/** Tailwind 클래스 병합 헬퍼. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
