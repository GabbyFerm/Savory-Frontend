import { useState } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { createIngredient } from "../../api/ingredients";
import type { Ingredient } from "../../types";
import { extractErrorMessage } from "../../utils/errorHandler";
import { getUnitOptions } from "../../utils/units";
import Button from "../common/Button";
import Input from "../common/Input";
import Modal from "../common/Modal";
import Select from "../common/Select";

interface NewIngredientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (ingredient: Ingredient) => void;
}

/** Lets the user make a private ingredient on My Ingredients */
export default function NewIngredientModal({
  isOpen,
  onClose,
  onCreated,
}: NewIngredientModalProps) {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const closeAndReset = () => {
    setName("");
    setUnit("");
    onClose();
  };

  const handleCreate = async () => {
    if (!name.trim() || !unit) {
      toast.error(t("myIngredients.fieldsMissing"));
      return;
    }

    setIsSaving(true);
    try {
      const ingredient = await createIngredient(name, unit);
      onCreated(ingredient);
      toast.success(t("myIngredients.created", { name: ingredient.name }));
      closeAndReset();
    } catch (error: unknown) {
      console.error("Failed to create ingredient:", error);
      toast.error(extractErrorMessage(error, t("recipeIngredients.createFailed")));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeAndReset} title={t("myIngredients.new")} isBusy={isSaving}>
      <div className="space-y-4 mb-6">
        <Input
          label={t("myIngredients.name")}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("myIngredients.namePlaceholder")}
          disabled={isSaving}
        />
        <Select
          label={t("myIngredients.unit")}
          placeholder={t("myIngredients.unitPlaceholder")}
          options={getUnitOptions("long")}
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          disabled={isSaving}
        />
      </div>

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={closeAndReset}
          disabled={isSaving}
          fullWidth
        >
          {t("common.cancel")}
        </Button>
        <Button type="button" onClick={handleCreate} disabled={isSaving} fullWidth>
          {isSaving ? t("myIngredients.creating") : t("myIngredients.create")}
        </Button>
      </div>
    </Modal>
  );
}
