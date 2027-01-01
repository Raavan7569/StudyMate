"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

const getSnapshot = () => new Date().getFullYear().toString();

const getServerSnapshot = () => "";

export function DynamicCopyright() {
  const year = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <p className="text-center text-xs leading-6 text-slate-500 sm:text-left">
      © {year ? `${year} ` : ""}StudyMate. All rights reserved.
    </p>
  );
}