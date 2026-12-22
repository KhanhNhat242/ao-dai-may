/** Ghép class có điều kiện (bản tối giản của `cn` kiểu shadcn, không dùng tailwind-merge). */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}
