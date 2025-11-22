// global.d.ts
export {};

declare global {
  interface Window {
    startThreeDs?: (request: any) => void;
  }
}
