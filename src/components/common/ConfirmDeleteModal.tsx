import Button from "./Button";
import Modal from "./Modal";

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  title: string;
  /** The name of what will be deleted, so the user can see that it is the right one */
  itemName: string;
  isDeleting: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

/** Asks the user to confirm before something is deleted for good */
export default function ConfirmDeleteModal({
  isOpen,
  title,
  itemName,
  isDeleting,
  onConfirm,
  onClose,
}: ConfirmDeleteModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} isBusy={isDeleting}>
      <p className="text-dark/60 mb-6">
        Are you sure you want to delete "{itemName}"? This action cannot be undone.
      </p>
      <div className="flex gap-3">
        <Button variant="outline" onClick={onClose} disabled={isDeleting} fullWidth>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={isDeleting} fullWidth>
          {isDeleting ? "Deleting..." : "Delete"}
        </Button>
      </div>
    </Modal>
  );
}
