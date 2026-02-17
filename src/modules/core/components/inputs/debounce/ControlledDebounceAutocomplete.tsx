import { HTMLAttributes, ReactNode, useEffect, useRef } from 'react';
import {
  Autocomplete,
  CircularProgress,
  ListItem,
  ListItemText,
  SxProps,
  TextField,
  Theme
} from '@mui/material';
import { AxiosResponse } from 'axios';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { debounce } from 'lodash';
import { useFetchDebounceOptions } from './hooks/useFetchDebounceOptions';

type Props<
  TForm extends FieldValues,
  TOption
> = {
  name: Path<TForm>;
  label: string;
  control: Control<TForm>;
  disabled?: boolean;
  labelKey: keyof TOption;
  noOptionsLabel?: string;
  sx?: SxProps<Theme>;
  getOptionsService: (
    querySearch: string,
  ) => Promise<AxiosResponse<TOption[]>>;
  shouldRestartInput?: boolean;
  inputDefaultValue?: string;
  selectFullObject?: boolean;
  getOptionIdentifier: (option: TOption) => string | number;
  renderOption?: (props: HTMLAttributes<HTMLLIElement>, option: TOption) => ReactNode;
  renderValue?: (value: TOption) => ReactNode;
};

function ControlledDebounceAutoComplete<
  TForm extends FieldValues,
  TOption
>({
  name,
  control,
  label,
  disabled = false,
  noOptionsLabel = 'No hay opciones',
  labelKey,
  sx = {},
  getOptionsService,
  shouldRestartInput,
  inputDefaultValue = '',
  selectFullObject = false,
  getOptionIdentifier,
  renderOption,
  renderValue,
}: Props<TForm, TOption>) {

  const {
    clearOptions,
    getOptions,
    isLoading,
    options,
    search,
    setSearch
  } = useFetchDebounceOptions<TOption>({
    getOptionsService,
  });

  const debouncedFetchRef = useRef(
    debounce((value: string) => {
      if (value.trim() !== '') {
        getOptions(value);
      } else {
        clearOptions();
      }
    }, 600)
  );

  useEffect(() => {
    return () => {
      debouncedFetchRef.current.cancel();
    };
  }, []);

  useEffect(() => {
    if (inputDefaultValue !== '') {
      setSearch(inputDefaultValue);
      debouncedFetchRef.current(inputDefaultValue);
    }
  }, [inputDefaultValue]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const currentOption =
          options?.find((option) =>
            selectFullObject
              ? value && getOptionIdentifier(option) === getOptionIdentifier(value)
              : getOptionIdentifier(option) === value
          ) || (selectFullObject ? value : null);

        return (
          <Autocomplete
            key={String(shouldRestartInput) + inputDefaultValue + name}
            disablePortal
            multiple={false}
            noOptionsText={noOptionsLabel}
            loadingText="Cargando..."
            options={options}
            value={currentOption as TOption | null}
            inputValue={search}
            onInputChange={(_, newInputValue) => {
              setSearch(newInputValue);
              debouncedFetchRef.current(newInputValue);
            }}
            onChange={(_, newValue, reason) => {
              if (reason === 'clear') {
                onChange(null);
                setSearch('');
                clearOptions();
                return;
              }

              if (selectFullObject) {
                onChange(newValue ?? null);
              } else {
                onChange(
                  newValue ? getOptionIdentifier(newValue) : null
                );
              }

              setSearch(
                newValue?.[labelKey]
                  ? String(newValue[labelKey])
                  : ''
              );
            }}
            isOptionEqualToValue={(option, val) =>
              !!val &&
              getOptionIdentifier(option) ===
                getOptionIdentifier(val)
            }
            getOptionLabel={(option) =>
              option?.[labelKey]
                ? String(option[labelKey])
                : ''
            }
            disabled={disabled}
            size="small"
            sx={sx}
            fullWidth
            filterOptions={(options) => options}
            renderOption={({ key: renderKey, ...props }, option) =>
              renderOption ? (
                renderOption(props, option)
              ) : (
                <ListItem key={renderKey} {...props}>
                  <ListItemText
                    primary={String(option?.[labelKey])}
                  />
                </ListItem>
              )
            }
            renderValue={renderValue && ((value) => renderValue(value))}
            renderInput={(params) => (
              <TextField
                {...params}
                label={label}
                error={!!error}
                helperText={error?.message ?? null}
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {isLoading && (
                        <CircularProgress size={20} />
                      )}
                      {params.InputProps.endAdornment}
                    </>
                  )
                }}
              />
            )}
          />
        );
      }}
    />
  );
}

export default ControlledDebounceAutoComplete;
