import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface QuoteState {
  name: string;
  birthDay: string;
  lastName: string;
}

const initialState: QuoteState = {
  name: '',
  birthDay: '',
  lastName: ''
};

const quoteSlice = createSlice({
  name: 'quote',
  initialState,
  reducers: {
    setQuote: (state: QuoteState, action: PayloadAction<QuoteState>) => {      
      state.birthDay = action.payload.birthDay;
      state.lastName = action.payload.lastName;
      state.name = action.payload.name;
    },
  },
});

export const { setQuote } = quoteSlice.actions;
export default quoteSlice.reducer;