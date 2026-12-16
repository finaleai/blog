declare module 'js-yaml' {
  export const JSON_SCHEMA: object;
  export function load(input: string, options?: { schema?: object; filename?: string }): unknown;
  export function dump(value: unknown, options?: { lineWidth?: number; noRefs?: boolean }): string;
}
