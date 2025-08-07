"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Transaction } from "@/app/types/Transaction";
import { UPDATE_TRANSACTION_STATUS } from "@/app/graphql/mutations";
import { request } from "graphql-request";
import { User } from "@/app/types/User";

const baseURL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

async function updateTransactionStatus(documentId: string, status: string) {
  const token = process.env.NEXT_PUBLIC_TEST_STRAPI_TOKEN;
  const url = `${baseURL}/graphql?timestamp=${Date.now()}`;
  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const variables = { documentId, return_status: status };

  try {
    const response = await request(
      url,
      UPDATE_TRANSACTION_STATUS,
      variables,
      headers
    );
    return response;
  } catch (error) {
    console.error("Error updating transaction status:", error);
    throw error;
  }
}

export default function TransactionsClient({
  user,
  transactions,
}: {
  user: User;
  transactions: Transaction[];
}) {
  const [transactionList, setTransactionList] = useState(transactions);

  console.log("User data from transactions client:", user.documentId);

  const lendedOut = transactionList.filter(
    (transaction) => transaction.owner_id.documentId === user.documentId
  );

  const borrowedItems = transactionList.filter(
    (transaction) => transaction.borrower_id.documentId === user.documentId
  );

  console.log("Borrowed:", borrowedItems);

  console.log("Lended out:", lendedOut);

  const formatDate = (date: string) => format(new Date(date), "MMM dd, yyyy");

  const handleStatusChange = async (documentId: string, status: string) => {
    try {
      await updateTransactionStatus(documentId, status);
      setTransactionList((prevList) =>
        prevList.map((transaction) =>
          transaction.item.documentId === documentId
            ? { ...transaction, return_status: status }
            : transaction
        )
      );
      window.location.reload();
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Transactions</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Items I Am Lending Out</h2>
          <ul className="space-y-4">
            {lendedOut.length === 0 ? (
              <p className="text-gray-500">No items currently lent out.</p>
            ) : (
              lendedOut.map((transaction) => (
                <li
                  key={transaction.item.documentId}
                  className="p-4 bg-white rounded-lg shadow-md"
                >
                  <h3 className="text-lg font-medium text-blue-600">
                    {transaction.item.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Price: ${transaction.item.price}
                  </p>
                  <p className="text-sm text-gray-600">
                    Borrower: {transaction.borrower_id.username}
                  </p>
                  <p className="text-sm text-gray-600">
                    Start Date: {formatDate(transaction.start_date)}
                  </p>
                  <p className="text-sm text-gray-600">
                    Status: {transaction.return_status}
                  </p>

                  {/* Display buttons based on the return_status */}
                  {transaction.return_status === "requested" && (
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() =>
                          handleStatusChange(transaction.documentId, "approved")
                        }
                        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() =>
                          handleStatusChange(transaction.documentId, "rejected")
                        }
                        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Reject
                      </button>
                    </div>
                  )}

                  {transaction.return_status === "approved" && (
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() =>
                          handleStatusChange(transaction.documentId, "returned")
                        }
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                      >
                        Mark as Returned
                      </button>
                      <button
                        onClick={() =>
                          handleStatusChange(transaction.documentId, "canceled")
                        }
                        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Cancel
                      </button>
                    </div>
                  )}

                  {transaction.return_status === "returned" && (
                    <button
                      onClick={() =>
                        handleStatusChange(transaction.documentId, "complete")
                      }
                      className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 mt-2"
                    >
                      Mark as Complete
                    </button>
                  )}
                </li>
              ))
            )}
          </ul>
        </div>
        {/* Borrowing Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Items I Am Borrowing</h2>
          <ul className="space-y-4">
            {borrowedItems.length === 0 ? (
              <p className="text-gray-500">
                No items currently being borrowed.
              </p>
            ) : (
              borrowedItems.map((transaction) => (
                <li
                  key={transaction.item.documentId}
                  className="p-4 bg-white rounded-lg shadow-md"
                >
                  <h3 className="text-lg font-medium text-blue-600">
                    {transaction.item.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Price: ${transaction.item.price}
                  </p>
                  <p className="text-sm text-gray-600">
                    Lender: {transaction.owner_id.username}
                  </p>
                  <p className="text-sm text-gray-600">
                    Start Date: {formatDate(transaction.start_date)}
                  </p>
                  <p className="text-sm text-gray-600">
                    Status: {transaction.return_status}
                  </p>

                  {/* Buttons for borrowed items based on status */}
                  {transaction.return_status === "approved" && (
                    <button
                      onClick={() =>
                        handleStatusChange(
                          transaction.documentId,
                          "requested_return"
                        )
                      }
                      className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 mt-2"
                    >
                      Request Return
                    </button>
                  )}

                  {transaction.return_status === "requested_return" && (
                    <p className="text-sm text-gray-600 mt-2">
                      Return requested. Waiting for approval.
                    </p>
                  )}
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
