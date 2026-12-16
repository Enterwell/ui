import {
  Button,
  type ButtonProps,
  Dialog,
  DialogActions,
  DialogContent,
  type DialogProps,
  Typography,
} from "@mui/material";
import { Stack } from "@mui/system";

/**
 * The confirm dialog props type.
 * @public
 */
export type ConfirmDialogProps = Omit<DialogProps, "open" | "onClose" | "color"> & {
  isOpen: boolean;
  header: string;
  message?: string;
  color?: ButtonProps["color"];
  confirmButtonText?: string;
  cancelButtonText?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

/**
 * The confirm dialog component.
 *
 * @param props - The props.
 * @returns The confirm dialog.
 * @public
 */
export function ConfirmDialog({
  isOpen,
  header,
  message,
  maxWidth = "xs",
  color = "primary",
  confirmButtonText = "Potvrdi",
  cancelButtonText = "Odustani",
  onConfirm,
  onCancel,
  children,
  ...rest
}: ConfirmDialogProps) {
  return (
    <Dialog open={isOpen} onClose={onCancel} maxWidth={maxWidth} {...rest}>
      <DialogContent>
        <Stack spacing={2} sx={{ px: 3 }}>
          <Typography variant="h2" sx={{ textAlign: "center", pt: 4 }}>
            {header}
          </Typography>
          {message && (
            <Typography color="textSecondary" sx={{ textAlign: "center" }}>
              {message}
            </Typography>
          )}
          {children}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button color="secondary" autoFocus onClick={onCancel} fullWidth>
          {cancelButtonText}
        </Button>
        <Button color={color} variant="contained" onClick={onConfirm} fullWidth>
          {confirmButtonText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
