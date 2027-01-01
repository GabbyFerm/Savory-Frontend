import { useState } from "react";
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
  const [name, setName] = useState(ingredient.name);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newName = name.trim();
    if (!newName) {
      toast.error("Please enter a name");
      return;
    }

    setIsSaving(true);
    try {
      await api.patch(`/ingredients/${ingredient.id}`, { name: newName });
      toast.success(`Ingredient renamed to "${newName}"`);
      onRenamed();
      onClose();
    } catch (error: unknown) {
      console.error("Failed to rename ingredient:", error);
      toast.error(extractErrorMessage(error, "Failed to rename ingredient"));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      title="Rename Ingredient"
      subtitle="The new name will show in all your recipes that use it."
      isBusy={isSaving}
    >
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <Input
            type="text"
            aria-label="Ingredient name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            required
            disabled={isSaving}
          />
        </div>

        <div className="flex gap-3">
          <Button type="button" variant="outline" onClick={onClose} disabled={isSaving} fullWidth>
            Cancel
          </Button>
          <Button type="submit" variant="secondary" disabled={isSaving} fullWidth>
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
