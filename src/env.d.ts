/// <reference types="astro/client" />

import type { InferSessionAPI } from "better-auth";

declare global {
  namespace App {
    interface Locals extends Record<string, any> {
      session: InferSessionAPI;
    }
  }
}
