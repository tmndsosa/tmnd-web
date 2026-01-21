import { create } from "zustand";

interface States {
  isInitialized: boolean;
}

interface Actions {
  setInitialized: (initialized: boolean) => void;
}

const useInitializeStore = create<States & Actions>((set) => ({
  isInitialized: false,
  setInitialized: (initialized: boolean) => set({ isInitialized: initialized }),
}));

export default useInitializeStore;
