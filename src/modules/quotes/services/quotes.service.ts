import { apiUrl } from '@shared/utils/axios';
import { isAxiosError } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import type { TCreateQuoteForm } from '../helpers/quoteValidationSchemas';

const bankAccountUrl = '/user.json';

export const QuotesService = () => {
 
  const createQuotes = createAsyncThunk(
    'create-quotes/create',
    async (data: TCreateQuoteForm) => {
      console.log(data, ' data')
      try {
        return (await apiUrl.get(`${bankAccountUrl}`)).data;
      } catch (error) {
        if (isAxiosError(error)) {
          return error.response?.data;
        }
      }
    }
  );

  return {
    createQuotes
  };
};
