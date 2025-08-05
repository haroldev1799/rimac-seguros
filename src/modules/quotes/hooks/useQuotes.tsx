/* eslint-disable @typescript-eslint/no-non-null-assertion */
import type { AppDispatch } from '@store';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { zodResolver } from '@hookform/resolvers/zod';
import { createQuoteValidationSchema, type TCreateQuoteForm } from '../helpers/quoteValidationSchemas';
import { QuotesService } from '../services/quotes.service';
import { setQuote } from '../store/QuotesSlice';
import { useNavigate } from 'react-router-dom';

export const useQuotes = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch<AppDispatch>();

  const createQuoteForm= useForm<TCreateQuoteForm>({
    resolver: zodResolver(createQuoteValidationSchema),
    mode: 'onChange'
  });

  const createQuoteMutation = useMutation({
    mutationFn: () =>
      dispatch(QuotesService().createQuotes(createQuoteForm.getValues())).unwrap(),

    onSuccess: (data) => {
      dispatch(setQuote(data));
      navigate('/plans');
    },
  });


  const submitCreateAccount: SubmitHandler<TCreateQuoteForm> = () => {
    createQuoteMutation.mutate();
  };


  return {
    forms: {
      createQuoteForm,
    },
    mutations: {
      createQuoteMutation,
    },
    submitHandlers: {
      submitCreateAccount,
    }
  };
};
