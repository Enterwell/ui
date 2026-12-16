import { mergeSlotProps } from "@mui/material/utils";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
  DatePicker as MuiDatePicker,
  type DatePickerProps as MuiDatePickerProps,
} from "@mui/x-date-pickers/DatePicker";
import type { PickersTextFieldProps } from "@mui/x-date-pickers/PickersTextField";
import { hr } from "date-fns/locale/hr";
import type { JSX } from "react";

/**
 * DatePicker props
 * @public
 */
export type DatePickerProps = MuiDatePickerProps & {
  helperText?: string;
  error?: boolean;
  required?: boolean;
  onBlur?: PickersTextFieldProps["onBlur"];
  renderInput?: (params: PickersTextFieldProps) => JSX.Element;
};

/**
 * Date picker component
 * @param props - The props
 * @returns The DatePicker component
 * @public
 */
export function DatePicker({
  onBlur,
  helperText,
  error,
  required,
  format = "dd.MM.yyyy.",
  renderInput,
  slots,
  slotProps,
  ...rest
}: DatePickerProps) {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={hr}>
      <MuiDatePicker
        format={format}
        slots={{ textField: renderInput, ...slots }}
        slotProps={{
          ...slotProps,
          textField: mergeSlotProps(slotProps?.textField, { error, helperText, required, onBlur }),
        }}
        {...rest}
      />
    </LocalizationProvider>
  );
}
