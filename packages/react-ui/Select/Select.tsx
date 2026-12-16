import { useDebounce } from "@enterwell/react-hooks";
import {
  Autocomplete,
  type ChipTypeMap,
  CircularProgress,
  Paper,
  type PaperProps,
  TextField,
} from "@mui/material";
import { type AutocompleteProps, createFilterOptions } from "@mui/material/Autocomplete";
import { mergeSlotProps } from "@mui/material/utils";
import {
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
  type SyntheticEvent,
  useEffect,
  useMemo,
  useState,
} from "react";

const ScrollLoadOffset = 100;

/**
 * Produces copy of array without duplicates (value property used for queality comparison).
 *
 * @param array - The input array.
 * @returns Returns new array.
 */
function distinctByValue<T extends SelectItem>(array: T[]) {
  const a = array.concat();
  for (let i = 0; i < a.length; ++i) {
    for (let j = i + 1; j < a.length; ++j) {
      if (a[i].value === a[j].value) a.splice(j--, 1);
    }
  }

  return a;
}

/**
 * The select item.
 * @public
 */
export type SelectItem = {
  value: string;
  label?: string;
};

/**
 * The props for the select component.
 * @param T - The select item.
 * @param ChipComponent - The chip component.
 * @public
 */
export type SelectProps<
  T extends SelectItem,
  ChipComponent extends React.ElementType = ChipTypeMap["defaultComponent"],
> = Omit<
  AutocompleteProps<T, boolean, false, false, ChipComponent>,
  "options" | "value" | "onChange" | "renderInput" | "renderOption"
> & {
  value: T | T[];
  options: T[];
  onChange: (event: SyntheticEvent<Element, Event>, value: T[]) => void;
  multiple?: boolean;
  placeholder?: string;
  loading?: boolean;
  label?: ReactNode;
  displayOption?: (option: T) => string | ReactNode;
  pageSize?: number;
  onPage?: (text: string | null, page: number, pageSize: number) => void;

  /**
   * Defaults to 200 (ms).
   */
  debounce?: number;
  noOptionsText?: string;
  loadingOptionsText?: string;
  error?: boolean;
  helperText?: string;
  required?: boolean;
  disableFilterOptions?: boolean;
  stopPropagationOnKeyCodeSpace?: boolean;
  onBlur?: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  listStartDecorator?: ReactNode;
  listEndDecorator?: ReactNode;
};

/**
 * The select component.
 *
 * @param props - The props.
 * @returns Returns the component.
 * @public
 */
export function Select<
  T extends SelectItem,
  ChipComponent extends React.ElementType = ChipTypeMap["defaultComponent"],
>({
  multiple,
  value,
  options,
  placeholder,
  loading: parentLoading,
  label,
  onChange,
  displayOption,
  pageSize,
  onPage,
  debounce = 200,
  noOptionsText = "Nema elemenata",
  loadingOptionsText = "Učitavanje...",
  error,
  helperText = "",
  required,
  disableFilterOptions,
  stopPropagationOnKeyCodeSpace,
  onBlur,
  listStartDecorator,
  listEndDecorator,
  slots,
  slotProps,
  ...rest
}: SelectProps<T, ChipComponent>) {
  // Input text and debounced text are used to more cleanly
  // call an BE for additional data when user changes input.
  const [inputText, setInputText] = useState<string | null>(null);
  const debouncedText = useDebounce(inputText, debounce);

  // Used to display loading icon when calling a callback for new data.
  const [loading, setLoading] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: New options or a changed page size end the loading state.
  useEffect(() => setLoading(false), [options, pageSize]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Only a new search should fetch page one, even with an inline onPage callback.
  useEffect(() => {
    if (debouncedText !== null && onPage) {
      if (!pageSize) {
        throw Error("Page size is required when using pagination.");
      }

      onPage(debouncedText, 0, pageSize);
    }
  }, [debouncedText]);

  /**
   * Handle the scroll pagination.
   * When user scroll to end, next page is requested.
   */
  const handleScrollPagination = () => {
    // If there is more pages to load, request next page
    if (options.length % (pageSize ?? 0) === 0) {
      setLoading(true);
      if (onPage) {
        if (!pageSize) {
          throw Error("Page size is required when using pagination.");
        }

        onPage(debouncedText, Math.floor(options.length / pageSize), pageSize);
      }
    }
  };

  /**
   * Handles the listbox scroll event.
   * @param event - event
   */
  const handleListboxScroll = (event: React.UIEvent<HTMLElement>) => {
    const listboxNode = event.currentTarget;
    const scrollOffset = listboxNode.scrollTop + listboxNode.clientHeight + ScrollLoadOffset;
    if (scrollOffset > listboxNode.scrollHeight) {
      handleScrollPagination();
    }
  };

  /**
   * Handle the dropdown opening.
   * Request initial page.
   */
  const handleOnOpen = () => {
    if (onPage) {
      if (!pageSize) {
        throw Error("Page size is required when using pagination.");
      }

      onPage(debouncedText, 0, pageSize);
    }
  };

  /**
   * Handle the dropwdown closed.
   * Clears the input text.
   * @return {void}
   */
  const handleOnClose = () => {
    setInputText(null);
  };

  /**
   * Handles key down event
   * @param event - event
   */
  const handleOnKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (stopPropagationOnKeyCodeSpace && event.key === " ") {
      event.stopPropagation();
    }
  };

  // If we passed in selected elements to the component, check if its an array.
  // Because, if its not, it needs to be.
  const defaultValue = Array.isArray(value) ? value : [value];
  const inputValue = multiple ? defaultValue : (defaultValue?.at(0) ?? null);

  // Merges both arrays and gets unique items
  const optionItems = distinctByValue(options.concat(defaultValue))
    .filter(Boolean)
    .map((o) => ({ ...o, text: o.value }));

  // Filter options
  const customFilterOptions = disableFilterOptions ? (x: T[]) => x : createFilterOptions<T>();

  /**
   * Handles the change event.
   * @param event - The event.
   * @param value - The value.
   */
  const handleChange = (event: SyntheticEvent<Element, Event>, value: T | T[] | null) => {
    if (Array.isArray(value)) {
      return onChange(event, value);
    }

    return onChange(event, value != null ? [value] : []);
  };

  const DecoratedPaper = useMemo(
    () =>
      // biome-ignore lint/correctness/noComponentHookFactories: Memoize the MUI slot until the decorators change.
      function DecoratedPaper({ children, ...props }: PaperProps) {
        return (
          <Paper {...props}>
            {listStartDecorator}
            {children}
            {listEndDecorator}
          </Paper>
        );
      },
    [listStartDecorator, listEndDecorator],
  );

  return (
    <Autocomplete<T, boolean, false, false, ChipComponent>
      onOpen={handleOnOpen}
      onClose={handleOnClose}
      onKeyDown={handleOnKeyDown}
      multiple={multiple}
      options={optionItems}
      value={inputValue}
      noOptionsText={parentLoading || loading ? loadingOptionsText : noOptionsText}
      isOptionEqualToValue={(to, cv) => to?.value === cv?.value}
      getOptionKey={(option) => option.value}
      // Options should have label property!
      getOptionLabel={(option) => option.label || option.value}
      // Passing only the value to the callback, because we don't really need an event or reason.
      onChange={(e, value) => handleChange(e, value)}
      onInputChange={(_, value) => setInputText(value)}
      renderOption={({ key, ...params }, option) => (
        <li key={key} {...params}>
          {displayOption ? displayOption(option) : option.label}
        </li>
      )}
      slots={{ paper: DecoratedPaper, ...slots }}
      slotProps={{
        ...slotProps,
        listbox: mergeSlotProps(slotProps?.listbox, { onScroll: handleListboxScroll }),
      }}
      filterOptions={customFilterOptions}
      renderInput={(params) => (
        <TextField
          {...params}
          error={error}
          required={required}
          helperText={helperText}
          variant="outlined"
          label={label}
          placeholder={placeholder}
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps.input,
              onBlur,
              endAdornment: (
                <>
                  {parentLoading || loading ? <CircularProgress color="inherit" size={20} /> : null}
                  {params.slotProps.input.endAdornment}
                </>
              ),
            },
          }}
        />
      )}
      {...rest}
    />
  );
}
