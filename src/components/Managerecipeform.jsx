"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

const DIFFICULTIES = ["Easy", "Medium", "Hard"];

const emptyForm = {
  name: "",
  cuisine: "",
  difficulty: "",
  caloriesPerServing: "",
  image: "",
};

export default function ManageRecipeForm({ mode = "add", initialData = null }) {
  const router = useRouter();
  const isEdit = mode === "edit";

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (isEdit && initialData) {
      setFormData({
        name: initialData.name || "",
        cuisine: initialData.cuisine || "",
        difficulty: initialData.difficulty || "",
        caloriesPerServing: initialData.caloriesPerServing || "",
        image: initialData.image || "",
      });
    }
  }, [isEdit, initialData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.cuisine.trim()) newErrors.cuisine = "Cuisine is required.";
    if (!formData.difficulty)
      newErrors.difficulty = "Please select a difficulty.";
    if (
      !formData.caloriesPerServing ||
      isNaN(formData.caloriesPerServing) ||
      Number(formData.caloriesPerServing) <= 0
    )
      newErrors.caloriesPerServing = "Enter a valid positive number.";
    if (!formData.image.trim()) newErrors.image = "Image URL is required.";
    else {
      try {
        new URL(formData.image);
      } catch {
        newErrors.image = "Enter a valid URL.";
      }
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      ...formData,
      caloriesPerServing: Number(formData.caloriesPerServing),
    };

    try {
      setLoading(true);
      if (isEdit) {
        await axios.put(`/api/recipes/${initialData._id}`, payload);
      } else {
        await axios.post("/api/recipes", payload);
      }
      router.push("/recipes");
    } catch (err) {
      setSubmitError(
        err?.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      name: "name",
      label: "Recipe Name",
      type: "text",
      placeholder: "e.g. Spaghetti Bolognese",
    },
    {
      name: "cuisine",
      label: "Cuisine",
      type: "text",
      placeholder: "e.g. Italian",
    },
    {
      name: "caloriesPerServing",
      label: "Calories per Serving",
      type: "number",
      placeholder: "e.g. 450",
    },
    {
      name: "image",
      label: "Image URL",
      type: "url",
      placeholder: "https://example.com/image.jpg",
    },
  ];

  return (
    <div className="  flex items-center justify-center px-4 ">
      <div className="card w-full max-w-lg bg-base-200 shadow-xl rounded-2xl ">
        <div className="card-body">
          {/* Header */}
          <h2 className="card-title text-2xl font-bold text-base-content">
            {isEdit ? "Edit Recipe" : "Add New Recipe"}
          </h2>
          <p className="text-sm text-base-content/60 mb-2">
            {isEdit
              ? "Update the details below and save your changes."
              : "Fill in the details to create a new recipe."}
          </p>

          {/* Submit Error */}
          {submitError && (
            <div role="alert" className="alert alert-error text-sm py-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{submitError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4 mt-2">
            {/* Text / Number / URL fields */}
            {fields.map(({ name, label, type, placeholder }) => (
              <div key={name} className="form-control w-full">
                <label className="label" htmlFor={name}>
                  <span className="label-text font-semibold">{label}</span>
                </label>
                <input
                  id={name}
                  name={name}
                  type={type}
                  placeholder={placeholder}
                  value={formData[name]}
                  onChange={handleChange}
                  className={`input input-bordered w-full ${errors[name] ? "input-error" : ""}`}
                />
                {errors[name] && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors[name]}
                    </span>
                  </label>
                )}
              </div>
            ))}

            {/* Difficulty Dropdown */}
            <div className="form-control w-full">
              <label className="label" htmlFor="difficulty">
                <span className="label-text font-semibold">Difficulty</span>
              </label>
              <select
                id="difficulty"
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className={`select select-bordered w-full ${errors.difficulty ? "select-error" : ""}`}
              >
                <option value="" disabled>
                  Select difficulty
                </option>
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {errors.difficulty && (
                <label className="label">
                  <span className="label-text-alt text-error">
                    {errors.difficulty}
                  </span>
                </label>
              )}
            </div>

            {/* Image Preview */}
            {formData.image && !errors.image && (
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-semibold text-base-content/60">
                    Image Preview
                  </span>
                </label>
                <img
                  src={formData.image}
                  alt="Preview"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                  className="w-full h-44 object-cover rounded-xl border border-base-300"
                />
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => router.back()}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-warning flex-1 text-white"
              >
                {loading && (
                  <span className="loading loading-spinner loading-sm" />
                )}
                {loading ? "Saving..." : isEdit ? "Save Changes" : "Add Recipe"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
