import { useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import type { Ingredient } from "../../types";
import { extractErrorMessage } from "../../utils/errorHandler";
import Button from "../common/Button";
import Input from "../common/Input";
import Modal from "../common/Modal";
import Select from "../common/Select";

interface NewIngredientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (ingredient: Ingredient) => void;
}

// The values must be units that the API accepts
const UNIT_OPTIONS = [
  { value: "g", label: "Grams (g)" },
  { value: "kg", label: "Kilograms (kg)" },
  { value: "ml", label: "Milliliters (ml)" },
  { value: "dl", label: "Deciliters (dl)" },
  { value: "l", label: "Liters (l)" },
  { value: "tsp", label: "Teaspoon (tsp)" },
  { value: "tbsp", label: "Tablespoon (tbsp)" },
  { value: "cup", label: "Cup" },
  { value: "pcs", label: "Pieces (pcs)" },
  { value: "pinch", label: "Pinch" },
  { value: "to taste", label: "To taste" },
];

/** Lets the user make a private ingredient, from the recipe form or from My Ingredients */
export default function NewIngredientModal({
  isOpen,
  onClose,
  onCreated,
}: NewIngredientModalProps) {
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
      toast.error("Please fill in all ingredient fields");
      return;
    }

    setIsSaving(true);
    try {
      const { data: ingredient } = await api.post<Ingredient>("/ingredients", {
        name: name.trim(),
        unit,
      });
      onCreated(ingredient);
      toast.success(`Ingredient "${ingredient.name}" created!`);
      closeAndReset();
    } catch (error: unknown) {
      console.error("Failed to create ingredient:", error);
      toast.error(extractErrorMessage(error, "Failed to create ingredient"));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeAndReset} title="Create New Ingredient" isBusy={isSaving}>
      <div className="space-y-4 mb-6">
        <Input
          label="Ingredient Name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Olive Oil"
          disabled={isSaving}
        />
        <Select
          label="Unit of Measurement"
          placeholder="Select unit"
          options={UNIT_OPTIONS}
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
          Cancel
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={handleCreate}
          disabled={isSaving}
          fullWidth
        >
          {isSaving ? "Creating..." : "Create"}
        </Button>
      </div>
    </Modal>
  );
}
