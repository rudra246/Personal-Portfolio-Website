"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** The page is prerendered once, so the year is read in the visitor's browser instead. */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <span>{year}</span>;
}
