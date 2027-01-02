import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation();
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} isBusy={isDeleting}>
      <p className="text-muted mb-6">{t("common.confirmDelete", { name: itemName })}</p>
      <div className="flex gap-3">
        <Button variant="outline" onClick={onClose} disabled={isDeleting} fullWidth>
          {t("common.cancel")}
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={isDeleting} fullWidth>
          {isDeleting ? t("common.deleting") : t("common.delete")}
        </Button>
      </div>
    </Modal>
  );
}
