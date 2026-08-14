/// <reference types="vite/client" />
 
// Explicit fallbacks so style/asset imports type-check even if the
// `vite/client` reference above fails to resolve.
declare module "*.css" {}
declare module "*.scss" {}
declare module "*.svg" {
  const src: string;
  export default src;
}
declare module "*.png" {
  const src: string;
  export default src;
}
 