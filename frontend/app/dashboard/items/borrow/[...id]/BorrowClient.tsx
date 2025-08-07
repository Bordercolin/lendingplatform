// app/borrow/BorrowClient.tsx
"use client";

import { useState } from "react";
import { Item } from "@/app/types/Item";
import { User } from "@/app/types/User";
import { CREATE_TRANSACTION_MUTATION } from "@/app/graphql/mutations";
import { request } from "graphql-request";
import { formatISO } from "date-fns";
import { useRouter } from "next/navigation";

const baseURL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

async function submitTransaction(data: {
  borrower_id: string;
  item: string;
  owner_id: string; // change to owner_id to match server-side schema
  start_date: string;
  end_date: string;
  return_status: string; // change to return_status to match GraphQL input
}) {
  const token = process.env.NEXT_PUBLIC_TEST_STRAPI_TOKEN;
  const url = `${baseURL}/graphql?timestamp=${Date.now()}`;
  const headers = {
    Authorization: `Bearer ${token}`,
  };

  // Format start_date and end_date as ISO strings
  const variables = {
    data: {
      ...data,
      start_date: formatISO(new Date(data.start_date)),
      end_date: formatISO(new Date(data.end_date)),
    },
  };

  try {
    const response = await request(
      url,
      CREATE_TRANSACTION_MUTATION,
      variables,
      headers
    );
    return response;
  } catch (error) {
    console.error("Error submitting transaction:", error);
    throw error;
  }
}

export default function BorrowClient({
  user,
  item,
}: {
  user: User;
  item: Item;
}) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    borrower_id: user.documentId,
    item: item.documentId,
    owner_id: item.owner.documentId,
    start_date: "",
    end_date: "",
    return_status: "requested",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitTransaction(formData);
      alert("Transaction submitted successfully!");
      router.push("/dashboard/transactions");
    } catch {
      alert("Failed to submit transaction.");
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Item Lend: <span className="text-blue-600">{item.name}</span>
      </h2>
      <h2 className="text-lg text-gray-700 mb-6">
        Owner of Item:{" "}
        <span className="text-blue-600">{item.owner.username}</span>
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col mb-4">
          <label
            htmlFor="start_date"
            className="text-sm font-medium text-gray-600 mb-1"
          >
            Start Date
          </label>
          <input
            type="date"
            name="start_date"
            id="start_date"
            value={formData.start_date}
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-col mb-4">
          <label
            htmlFor="end_date"
            className="text-sm font-medium text-gray-600 mb-1"
          >
            End Date
          </label>
          <input
            type="date"
            name="end_date"
            id="end_date"
            value={formData.end_date}
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
