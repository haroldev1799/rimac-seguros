/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';
import { type FieldErrors, type UseFormRegister } from 'react-hook-form';

interface IProps {
  label?: string;
  name: string;
  icon?: string;
  iconError?: string;
  type: string;
  placeholder?: string;
  size?: 1 | 2 | 3 | 4;
  top?: string;
  left?: string;
  width?: number;
  formRegister: UseFormRegister<any>;
  error: FieldErrors<any>;
  max?: number;
  unscale?: boolean;
  form?: any;
  centered?: boolean;
  noPadding?: boolean;
  noWhiteSpace?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
}

export function Input({
  label,
  name,
  type,
  placeholder,
  formRegister,
  error,
  max,
  form,
  noWhiteSpace,
  isLoading,
  disabled,
}: IProps) {

  const [customType, setCustomType] = useState<string>(
    type === 'date' ? 'text' : type
  );

  const [maxLength, setMaxLength] = useState<number>(max || 300);

  const now = new Date(),
    minDate = now.toISOString().substring(0, 10);
  return (
    <React.Fragment>
      <label className='text-base font-bold text-primary-900' htmlFor={name}>
        {label}
      </label>
      <div className='group relative w-full'>
        {isLoading ? (
          <div className='relative animate-pulse rounded-[4px] bg-gradient-to-br text-white'>
            <div className='h-14 w-full rounded-sm bg-neutral-100'></div>
          </div>
        ) : (
          <>
            <input
              type={
                true
                  ? 'text'
                  : type === 'number'
                  ? 'text'
                  : type === 'alphanumeric'
                  ? 'text'
                  : customType ?? type
              }
              onWheel={(event) => event.currentTarget.blur()}
              maxLength={maxLength}
              disabled={disabled}
              id={name}
              // className={clsx(
              //   !(error[name] || error[''])
              //     ? 'border-neutral-300 focus:border-primary-500'
              //     : 'border-secondary-900 focus:border-secondary-900',
              //   icon ? 'pl-10' : 'pl-0',
              //   unscale && 'md:scale-105',
              //   form.watch(name) && 'border-primary-500',
              //   'relative mt-0 w-full border-0 border-b bg-neutral-50 pb-2 font-medium text-neutral-800 placeholder-neutral-400 caret-primary-500 outline-none ring-0 focus:outline-none focus:ring-0',
              //   !centered ? 'pt-[24px]' : '!pl-3 pb-[16px] pt-[18px]',
              //   noPadding && '!pl-3',
              //   disabled && 'pointer-events-none opacity-50'
              // )}
              autoComplete='off'
              max={type === 'date' ? minDate : undefined}
              {...formRegister(name, {
                onChange: (e) => {
                  if (type === 'number') {
                    if (e.target.value.match(/[0-9]*$/)) {
                      e.target.value = e.target.value.replace(/[^0-9]/g, '');
                    }
                  }
                  if (type === 'alphanumeric') {
                    // match alphanumeric and remove the non alphanumeric characters
                    if (e.target.value.match(/[a-zA-Z0-9]*$/)) {
                      e.target.value = e.target.value.replace(
                        /[^a-zA-Z0-9]/g,
                        ''
                      );
                    }
                  }
                  if (type === 'money') {
                    if (e.target.value.match(/[0-9.]*$/)) {
                      if (
                        e.target.value.startsWith('0') &&
                        e.target.value.split('')[1] !== '.'
                      ) {
                        e.target.value = e.target.value.substring(0, 1);
                      }
                      if (e.target.value.startsWith('.')) {
                        e.target.value = e.target.value.replaceAll('.', '');
                      }

                      if (
                        e.target.value
                          .split('')
                          .filter((e: string) => e === '.').length > 1
                      ) {
                        e.target.value = e.target.value.replace(
                          /.([^.]*)$/,
                          '' + '$1'
                        );
                        if (e.target.value.split('.').length > 1) {
                          while (e.target.value.split('.')[1].length > 2) {
                            e.target.value = e.target.value.substring(
                              0,
                              e.target.value.length - 1
                            );
                          }
                        }
                      }

                      if (e.target.value.split('.').length > 1) {
                        if (
                          e.target.value
                            .split('.')
                            .filter((e: any) => e !== '')[1]
                        ) {
                          while (
                            e.target.value
                              .split('.')
                              .filter((e: any) => e !== '')[1].length > 2
                          ) {
                            e.target.value = e.target.value.substring(
                              0,
                              e.target.value.length - 1
                            );
                          }
                        }
                      }

                      e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                    }
                  }
                  if (max) {
                    const maxLength =
                      e.target.value.includes('.') && type === 'money'
                        ? max + 3
                        : max;
                    setMaxLength(maxLength);
                    if (e.target.value.length > maxLength) {
                      e.target.value = e.target.value.slice(
                        0,
                        e.target.value.length - 1
                      );
                    }
                  }
                  if (noWhiteSpace) {
                    if (e.target.value.includes(' ')) {
                      e.target.value = e.target.value.replaceAll(' ', '');
                    }
                  }
                },
                onBlur: () => {
                  if (type === 'date') {
                    form.watch(name) === '' && setCustomType('text');
                  }
                },
              })}
              onFocus={() => type === 'date' && setCustomType('date')}
            />
            {placeholder && (
              <label
              >
                {placeholder}
              </label>
            )}
          </>
        )}
      </div>
      {(error[name] || error['']) && (
        <span className='mt-1 flex flex-col text-xs text-secondary-900'>
          {error[name]?.message as string}
          {error[name]?.message && <br />}
          {error['']?.message as string}
        </span>
      )}
    </React.Fragment>
  );
}
