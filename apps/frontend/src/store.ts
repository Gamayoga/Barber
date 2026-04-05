import { atom } from "jotai";
import type { Barber } from "./types";

export const selectedBarberAtom = atom<Barber | null>(null);
