import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface ServiceEntry {
  id: string;
  date: string;
  topicId: string;
  hours?: number;
  notes?: string;
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  brand: string;
  model?: string;
  serial?: string;
  hours?: number;
  purchaseYear?: number;
  notes?: string;
  history: ServiceEntry[];
  createdAt: string;
}

interface EquipmentContextValue {
  equipment: Equipment[];
  loaded: boolean;
  add: (data: Omit<Equipment, "id" | "createdAt" | "history">) => Promise<Equipment>;
  update: (id: string, patch: Partial<Equipment>) => Promise<void>;
  remove: (id: string) => Promise<void>;
  logService: (
    equipmentId: string,
    entry: Omit<ServiceEntry, "id">,
  ) => Promise<void>;
  removeService: (equipmentId: string, entryId: string) => Promise<void>;
  getById: (id: string) => Equipment | undefined;
}

const STORAGE_KEY = "@seg/equipment-v1";

const EquipmentContext = createContext<EquipmentContextValue | undefined>(
  undefined,
);

function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

export function EquipmentProvider({ children }: { children: React.ReactNode }) {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Equipment[];
          setEquipment(parsed);
        }
      } catch {
        // ignore corrupt store
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  const persist = useCallback(async (next: Equipment[]) => {
    setEquipment(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // best-effort
    }
  }, []);

  const add = useCallback<EquipmentContextValue["add"]>(
    async (data) => {
      const newItem: Equipment = {
        ...data,
        id: uid(),
        history: [],
        createdAt: new Date().toISOString(),
      };
      const next = [newItem, ...equipment];
      await persist(next);
      return newItem;
    },
    [equipment, persist],
  );

  const update = useCallback<EquipmentContextValue["update"]>(
    async (id, patch) => {
      const next = equipment.map((e) => (e.id === id ? { ...e, ...patch } : e));
      await persist(next);
    },
    [equipment, persist],
  );

  const remove = useCallback<EquipmentContextValue["remove"]>(
    async (id) => {
      const next = equipment.filter((e) => e.id !== id);
      await persist(next);
    },
    [equipment, persist],
  );

  const logService = useCallback<EquipmentContextValue["logService"]>(
    async (equipmentId, entry) => {
      const next = equipment.map((e) => {
        if (e.id !== equipmentId) return e;
        const newEntry: ServiceEntry = { ...entry, id: uid() };
        return { ...e, history: [newEntry, ...e.history] };
      });
      await persist(next);
    },
    [equipment, persist],
  );

  const removeService = useCallback<EquipmentContextValue["removeService"]>(
    async (equipmentId, entryId) => {
      const next = equipment.map((e) => {
        if (e.id !== equipmentId) return e;
        return { ...e, history: e.history.filter((h) => h.id !== entryId) };
      });
      await persist(next);
    },
    [equipment, persist],
  );

  const getById = useCallback(
    (id: string) => equipment.find((e) => e.id === id),
    [equipment],
  );

  const value = useMemo(
    () => ({
      equipment,
      loaded,
      add,
      update,
      remove,
      logService,
      removeService,
      getById,
    }),
    [equipment, loaded, add, update, remove, logService, removeService, getById],
  );

  return (
    <EquipmentContext.Provider value={value}>
      {children}
    </EquipmentContext.Provider>
  );
}

export function useEquipment(): EquipmentContextValue {
  const ctx = useContext(EquipmentContext);
  if (!ctx) {
    throw new Error("useEquipment must be used within EquipmentProvider");
  }
  return ctx;
}
