import { useState } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import api from "../../api/axios";
import type { Ingredient } from "../../types";
import { extractErrorMessage } from "../../utils/errorHandler";
import Button from "../common/Button";
import Input from "../common/Input";
import Modal from "../common/Modal";

interface RenameIngredientModalProps {
  ingredient: Ingredient;
  onClose: () => void;
  onRenamed: () => void;
}

/** Lets the user give one of their own ingredients a new name */
export default function RenameIngredientModal({
  ingredient,
  onClose,
  onRenamed,
}: RenameIngredientModalProps) {
  const { t } = useTranslation();
  const [name, setName] = useState(ingredient.name);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newName = name.trim();
    if (!newName) {
      toast.error(t("myIngredients.nameMissing"));
      return;
    }

    setIsSaving(true);
    try {
      await api.patch(`/ingredients/${ingredient.id}`, { name: newName });
      toast.success(t("myIngredients.renamed", { name: newName }));
      onRenamed();
      onClose();
    } catch (error: unknown) {
      console.error("Failed to rename ingredient:", error);
      toast.error(extractErrorMessage(error, t("myIngredients.renameFailed")));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={t("myIngredients.renameTitle")}
      subtitle={t("myIngredients.renameText")}
      isBusy={isSaving}
    >
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <Input
            type="text"
            aria-label={t("myIngredients.ingredientName")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            required
            disabled={isSaving}
          />
        </div>

        <div className="flex gap-3">
          <Button type="button" variant="outline" onClick={onClose} disabled={isSaving} fullWidth>
            {t("common.cancel")}
          </Button>
          <Button type="submit" disabled={isSaving} fullWidth>
            {isSaving ? t("common.saving") : t("common.save")}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
