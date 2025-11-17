import { createPortal } from 'react-dom';
import type { ReactNode } from 'react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isLoading?: boolean;
  confirmVariant?: ButtonProps['variant'];
  cancelVariant?: ButtonProps['variant'];
  confirmButtonClassName?: string;
  cancelButtonClassName?: string;
  footer?: ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirmer',
  cancelLabel = 'Annuler',
  isLoading = false,
  confirmVariant = 'primary',
  cancelVariant = 'outline',
  confirmButtonClassName,
  cancelButtonClassName,
  footer,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-16 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-24 shadow-2xl">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          {description && (
            <p className="text-sm text-gray-600">{description}</p>
          )}
        </div>

        {footer}

        <div className="mt-24 flex justify-end gap-4">
          <Button
            variant={cancelVariant}
            onClick={onCancel}
            disabled={isLoading}
            className={cn('px-6', cancelButtonClassName)}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={confirmVariant}
            onClick={onConfirm}
            disabled={isLoading}
            className={cn('px-6', confirmButtonClassName)}
          >
            {isLoading ? 'Patientez...' : confirmLabel}
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
}
