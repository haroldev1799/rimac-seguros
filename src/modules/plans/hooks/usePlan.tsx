import type { IPlan } from "../interfaces/IPlan.interface";
import { useStateCallback } from "@shared/hooks/useStateCallback";

export const usePlans = () => {
  const [selectedPlan, setSelectedPlan] =
    useStateCallback<IPlan | null>(null);
  return {
    state: {
      setSelectedPlan,
      selectedPlan,
    }
  };
};
