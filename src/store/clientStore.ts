import { create } from 'zustand';

export interface ClientData {
  name: string;
  amount: string;
  occupation: string;
  incomeLevel: string;
  incomeProof: string;
}

export interface Client {
  id: string;
  name: string;
  amount: number;
  status: 'nuevo' | 'analisis' | 'incompleto' | 'listo';
  date: string;
}

interface ClientStore {
  clients: Client[];
  currentClientData: ClientData | null;
  selectedClientId: string | null;
  setCurrentClientData: (data: ClientData | null) => void;
  setSelectedClientId: (id: string | null) => void;
  addClient: (client: Client) => void;
  reset: () => void;
}

const INITIAL_CLIENTS: Client[] = [
  { id: '1', name: 'María González López',     amount: 3500000, status: 'listo',      date: '15 Ene 2026' },
  { id: '2', name: 'Carlos Rodríguez Martínez', amount: 2000000, status: 'analisis',   date: '20 Ene 2026' },
  { id: '3', name: 'Ana Hernández Sánchez',     amount: 1800000, status: 'incompleto', date: '22 Ene 2026' },
  { id: '4', name: 'Roberto Pérez García',      amount: 4200000, status: 'nuevo',      date: '25 Ene 2026' },
];

export const useClientStore = create<ClientStore>((set) => ({
  clients: INITIAL_CLIENTS,
  currentClientData: null,
  selectedClientId: null,
  setCurrentClientData: (data) => set({ currentClientData: data }),
  setSelectedClientId: (id) => set({ selectedClientId: id }),
  addClient: (client) => set((state) => ({ clients: [client, ...state.clients] })),
  reset: () => set({ currentClientData: null, selectedClientId: null }),
}));
