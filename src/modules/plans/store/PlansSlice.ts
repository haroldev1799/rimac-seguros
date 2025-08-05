import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface PlanState {
  list: [];
}

const initialState: PlanState = {
  list: []
};

export const planSlice = createSlice({
  name: 'plan',
  initialState,
  reducers: {
    setPlan: (state: PlanState, action: PayloadAction<PlanState>) => {      
      state.list = action.payload.list;
    },
  },
})

// Action creators are generated for each case reducer function
export const { setPlan } = planSlice.actions

export default planSlice.reducer