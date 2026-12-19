// Услуги, которые посетитель хочет заказать: кнопки «Add» на карточках услуг и выбор в форме заявки — один список.
// Хранится в браузере (localStorage), поэтому не теряется при переходе на другую страницу. Ключ услуги — её icon в content.ts.

import { useSyncExternalStore } from "react";

const KEY = "kate-services";
const EVENT = "kate-services-change";
const NONE: string[] = [];

let cacheRaw: string | null = null;
let cache: string[] = NONE;
let memory = ""; // запасной вариант, если localStorage закрыт

function read(): string[] {
  let raw = memory;
  try {
    raw = localStorage.getItem(KEY) ?? "";
  } catch {}
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cache = raw ? raw.split(",") : NONE;
  }
  return cache;
}

function write(list: string[]) {
  memory = list.join(",");
  try {
    if (memory) localStorage.setItem(KEY, memory);
    else localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb); // другая вкладка
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export const useBooking = () => useSyncExternalStore(subscribe, read, () => NONE);
export const toggleService = (id: string) => {
  const list = read();
  write(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
};
export const clearServices = () => write(NONE);
