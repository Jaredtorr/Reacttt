import { create } from "zustand";

interface Alumno {
  id?: number;
  matricula: number;
  nombre: string;
  apP: string;
  apM: string;
  permisos: number;
  correo: string;
  numero: string;
  numTutor: string;
}

interface AlumnosStore {
  resultados: Alumno[];
  setResultados: (resultados: Alumno[]) => void;
}

export const useAlumnosStore = create<AlumnosStore>((set) => ({
  resultados: [],
  setResultados: (resultados) => set({ resultados }),
}));
