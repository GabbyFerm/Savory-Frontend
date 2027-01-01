import type { ReactNode } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  /** Stops the user from closing the modal, for example while something is being saved */
  isBusy?: boolean;
  children: ReactNode;
}

/** The frame that all modals share: backdrop, panel, title and close button */
export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  isBusy = false,
  children,
}: ModalProps) {
  // Dialog also calls this for the Escape key and for clicks outside the panel
  const handleClose = () => {
    if (!isBusy) onClose();
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} className="relative z-50">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-dark/60 backdrop-blur-sm" aria-hidden="true" />

      {/* Modal container */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="relative bg-light rounded-lg p-8 max-w-md w-full shadow-2xl max-h-[90vh] overflow-y-auto">
          <button
            type="button"
            onClick={handleClose}
            disabled={isBusy}
            aria-label="Close"
            className="absolute top-4 right-4 text-dark hover:text-darkTeal transition disabled:opacity-50"
          >
            <X size={24} />
          </button>

          <DialogTitle
            className={`font-display text-3xl font-bold text-dark ${subtitle ? "mb-2" : "mb-6"}`}
          >
            {title}
          </DialogTitle>
          {subtitle && <p className="text-dark/80 mb-6 text-sm">{subtitle}</p>}

          {children}
        </DialogPanel>
      </div>
    </Dialog>
  );
}
