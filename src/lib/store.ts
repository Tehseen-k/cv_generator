import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CvData, emptyCvData } from '../types/cv';

interface CvState {
  data: CvData;
  currentStep: number;
  selectedTemplate: string;
  hasHydrated: boolean;
  updateData: (partialData: Partial<CvData>) => void;
  setStep: (step: number) => void;
  setTemplate: (templateId: string) => void;
  setHasHydrated: (value: boolean) => void;
  reset: () => void;
}

export const useCvStore = create<CvState>()(
  persist(
    (set) => ({
      data: emptyCvData,
      currentStep: 1,
      selectedTemplate: 'modern',
      hasHydrated: false,
      updateData: (partialData) =>
        set((state) => ({
          data: { ...state.data, ...partialData },
        })),
      setStep: (step) => set({ currentStep: step }),
      setTemplate: (templateId) => set({ selectedTemplate: templateId }),
      setHasHydrated: (value) => set({ hasHydrated: value }),
      reset: () => set({ data: emptyCvData, currentStep: 1, selectedTemplate: 'modern' }),
    }),
    {
      name: 'cv-generator-storage',
      merge: (persistedState, currentState) => {
        const typedPersisted = persistedState as Partial<CvState> | undefined;

        return {
          ...currentState,
          ...typedPersisted,
          data: {
            ...emptyCvData,
            ...(typedPersisted?.data ?? {}),
            personalInfo: {
              ...emptyCvData.personalInfo,
              ...(typedPersisted?.data?.personalInfo ?? {}),
            },
          },
        };
      },
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
