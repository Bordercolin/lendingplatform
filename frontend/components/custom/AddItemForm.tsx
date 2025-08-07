"use client";

import React, { useEffect, useReducer, useState } from "react";
import { request } from "graphql-request";
import { CREATE_ITEM_MUTATION } from "../../app/graphql/mutations";

const GRAPHQL_API_URL = `${process.env.NEXT_PUBLIC_STRAPI_API_URL}/graphql`;

interface CreateItemResponse {
  createItem: {
    name: string;
  };
}

interface FormValues {
  name: string;
  description: string;
  price: number;
  available: boolean;
  categories: string[];
  owner: string;
}

type Action =
  | { name: keyof FormValues; value: string | number | boolean | string[] }
  | { name: "reset"; value: FormValues };

const initialState: FormValues = {
  name: "",
  description: "",
  price: 0,
  available: true,
  categories: [],
  owner: "",
};

// Response types for owners and categories
interface OwnerResponse {
  usersPermissionsUsers: { documentId: string; username: string }[];
}

interface CategoryResponse {
  categories: { documentId: string; name: string }[];
}

function formReducer(state: FormValues, action: Action): FormValues {
  if (action.name === "reset") {
    return action.value; // Reset the entire form state
  }
  return {
    ...state,
    [action.name]: action.value,
  };
}

const AddItemForm: React.FC = () => {
  const [formValues, dispatch] = useReducer(formReducer, initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [owners, setOwners] = useState<
    { documentId: string; username: string }[]
  >([]);
  const [categories, setCategories] = useState<
    { documentId: string; name: string }[]
  >([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Explicitly type the request response
        const ownerResponse = await request<OwnerResponse>(
          GRAPHQL_API_URL,
          `
          query {
            usersPermissionsUsers {
              documentId
              username
            }
          }
        `
        );

        const categoryResponse = await request<CategoryResponse>(
          GRAPHQL_API_URL,
          `
          query {
            categories {
              name
              documentId
            }
          }
        `
        );

        setOwners(ownerResponse.usersPermissionsUsers);
        setCategories(categoryResponse.categories);
      } catch (err) {
        setError("Failed to load owners or categories");
      }
    };

    fetchData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const newValue = name === "price" ? parseFloat(value) : value;
    dispatch({ name: name as keyof FormValues, value: newValue });
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedCategories = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );
    dispatch({ name: "categories", value: selectedCategories });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await request<CreateItemResponse>(GRAPHQL_API_URL, CREATE_ITEM_MUTATION, {
        data: formValues,
      });
      setSuccessMessage(
        `Item created successfully: ${response.createItem.name}`
      );
      dispatch({ name: "reset", value: initialState });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto bg-white p-8 shadow-md rounded-lg mt-8"
    >
      <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
        Add New Item
      </h2>

      <label className="block text-gray-700 mb-2">
        Name:
        <input
          type="text"
          name="name"
          value={formValues.name}
          onChange={handleChange}
          required
          className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>

      <label className="block text-gray-700 mb-2">
        Description:
        <input
          type="text"
          name="description"
          value={formValues.description}
          onChange={handleChange}
          required
          className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>

      <label className="block text-gray-700 mb-2">
        Price:
        <input
          type="number"
          name="price"
          value={formValues.price}
          onChange={handleChange}
          required
          className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>

      <label className="block text-gray-700 mb-2">
        Available:
        <select
          name="available"
          value={formValues.available ? "true" : "false"}
          onChange={(e) =>
            dispatch({ name: "available", value: e.target.value === "true" })
          }
          className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>
      </label>

      <label className="block text-gray-700 mb-2">
        Categories:
        <select
          name="categories"
          value={formValues.categories}
          onChange={handleCategoryChange}
          required
          className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {categories.map((category) => (
            <option key={category.documentId} value={category.documentId}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-gray-700 mb-2">
        Owner:
        <select
          name="owner"
          value={formValues.owner}
          onChange={handleChange}
          required
          className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select an owner</option>
          {owners.map((owner) => (
            <option key={owner.documentId} value={owner.documentId}>
              {owner.username}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        disabled={loading}
        className={`w-full py-2 mt-4 rounded text-white ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-500 hover:bg-blue-600"
        } focus:outline-none`}
      >
        {loading ? "Creating..." : "Create Item"}
      </button>

      {error && <p className="mt-4 text-red-600">Error: {error}</p>}
      {successMessage && (
        <p className="mt-4 text-green-600">{successMessage}</p>
      )}
    </form>
  );
};

export default AddItemForm;
