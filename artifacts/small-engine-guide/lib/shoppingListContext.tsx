import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface ShoppingItem {
  id: string;
  name: string;
  detail?: string;
  options?: string[];
  topicId?: string;
  topicTitle?: string;
  checked: boolean;
  addedAt: string;
}

export interface ShoppingListContextValue {
  items: ShoppingItem[];
  loaded: boolean;
  add: (
    item: Omit<ShoppingItem, "id" | "checked" | "addedAt">,
  ) => Promise<ShoppingItem>;
  remove: (id: string) => Promise<void>;
  removeByName: (name: string, topicId?: string) => Promise<void>;
  toggle: (id: string) => Promise<void>;
  clearChecked: () => Promise<void>;
  clearAll: () => Promise<void>;
  isInList: (name: string, topicId?: string) => boolean;
  count: number;
  pendingCount: number;
}

const STORAGE_KEY = "@seg/shopping-v1";

const ShoppingContext = createContext<ShoppingListContextValue | undefined>(
  undefined,
);

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

export function ShoppingListProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setItems(JSON.parse(raw));
      } catch {
        // ignore corrupt storage
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  const persist = useCallback(async (next: ShoppingItem[]) => {
    setItems(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore write errors
    }
  }, []);

  const add = useCallback<ShoppingListContextValue["add"]>(
    async (data) => {
      const newItem: ShoppingItem = {
        ...data,
        id: uid(),
        checked: false,
        addedAt: new Date().toISOString(),
      };
      await persist([newItem, ...items]);
      return newItem;
    },
    [items, persist],
  );

  const remove = useCallback(
    async (id: string) => {
      await persist(items.filter((i) => i.id !== id));
    },
    [items, persist],
  );

  const removeByName = useCallback(
    async (name: string, topicId?: string) => {
      await persist(
        items.filter((i) => !(i.name === name && i.topicId === topicId)),
      );
    },
    [items, persist],
  );

  const toggle = useCallback(
    async (id: string) => {
      await persist(
        items.map((i) =>
          i.id === id ? { ...i, checked: !i.checked } : i,
        ),
      );
    },
    [items, persist],
  );

  const clearChecked = useCallback(async () => {
    await persist(items.filter((i) => !i.checked));
  }, [items, persist]);

  const clearAll = useCallback(async () => {
    await persist([]);
  }, [persist]);

  const isInList = useCallback(
    (name: string, topicId?: string) =>
      items.some((i) => i.name === name && i.topicId === topicId),
    [items],
  );

  const count = items.length;
  const pendingCount = items.filter((i) => !i.checked).length;

  const value = useMemo<ShoppingListContextValue>(
    () => ({
      items,
      loaded,
      add,
      remove,
      removeByName,
      toggle,
      clearChecked,
      clearAll,
      isInList,
      count,
      pendingCount,
    }),
    [
      items,
      loaded,
      add,
      remove,
      removeByName,
      toggle,
      clearChecked,
      clearAll,
      isInList,
      count,
      pendingCount,
    ],
  );

  return (
    <ShoppingContext.Provider value={value}>
      {children}
    </ShoppingContext.Provider>
  );
}

export function useShoppingList(): ShoppingListContextValue {
  const ctx = useContext(ShoppingContext);
  if (!ctx)
    throw new Error("useShoppingList must be used inside ShoppingListProvider");
  return ctx;
}
