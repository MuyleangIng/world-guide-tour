import { seedStore } from "@/lib/seed-data";
import type { TravelStore } from "@/lib/types";

declare global {
  var __worldTripGuideStore: TravelStore | undefined;
}

function cloneSeedStore(): TravelStore {
  return JSON.parse(JSON.stringify(seedStore)) as TravelStore;
}

export function getMemoryStore() {
  if (!globalThis.__worldTripGuideStore) {
    globalThis.__worldTripGuideStore = cloneSeedStore();
  }

  return globalThis.__worldTripGuideStore;
}
