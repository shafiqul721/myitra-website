"use client";

import { useSyncExternalStore } from "react";

export type CartLine = { slug: string; quantity: number };

const STORAGE_KEY = "myitra-cart";
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    lines = Array.isArray(parsed) ? (parsed as CartLine[]) : EMPTY;
  } catch {
    lines = EMPTY;
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

function save(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable (private mode); the cart still works for this visit.
  }
  emit();
}

function onStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY) {
    loaded = false;
    load();
    emit();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return lines;
}

function getServerSnapshot() {
  return EMPTY;
}

export function addToCart(slug: string, quantity = 1) {
  load();
  const existing = lines.find((l) => l.slug === slug);
  save(
    existing
      ? lines.map((l) => (l.slug === slug ? { ...l, quantity: l.quantity + quantity } : l))
      : [...lines, { slug, quantity }],
  );
}

export function setQuantity(slug: string, quantity: number) {
  load();
  if (quantity <= 0) return removeFromCart(slug);
  save(lines.map((l) => (l.slug === slug ? { ...l, quantity } : l)));
}

export function removeFromCart(slug: string) {
  load();
  save(lines.filter((l) => l.slug !== slug));
}

export function clearCart() {
  save(EMPTY);
}

export function useCart() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const count = current.reduce((sum, l) => sum + l.quantity, 0);
  return { lines: current, count };
}
