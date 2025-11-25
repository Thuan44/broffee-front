import { createPortal } from 'react-dom';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';

interface DialogProps {
  open: boolean;
  title?: string;
  children?: ReactNode;
  footer?: ReactNode;
  onClose?: () => void;
}

export function Dialog({
  open,
  title,
  children,
  footer,
  onClose,
}: DialogProps) {
  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-24 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            {title && (
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            )}
          </div>
          <div>
            <Button variant="ghost" size="sm" onClick={onClose} className="p-2">
              Fermer
            </Button>
          </div>
        </div>

        <div className="mt-4">{children}</div>

        {footer && <div className="mt-6 flex justify-end">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}

export default Dialog;
