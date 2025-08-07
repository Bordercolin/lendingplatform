// app/dashboard/transactions/page.tsx
import { getUserMeLoader } from "@/data/services/get-user-me-loader";
import { request } from "graphql-request";
import { Transaction } from "@/app/types/Transaction";
import TransactionsClient from "./TransactionsClient";

const baseURL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

async function fetchTransactions() {
  const query = `
    query Transactions {
      transactions {
        documentId
        borrower_id {
          username
          documentId
        }
        item {
          documentId
          name
          price
        }
        start_date
        owner_id {
          username
          documentId
        }
        return_status
        end_date
      }
    }
  `;

  const token = process.env.NEXT_PUBLIC_TEST_STRAPI_TOKEN;
  const url = `${baseURL}/graphql?timestamp=${Date.now()}`;
  const headers = {
    Authorization: `Bearer ${token}`,
  };
  

  try {
    const response: { transactions: Transaction[] } = await request(
      url,
      query,
      undefined,
      headers
    );
    return response.transactions;
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return [];
  }
}

export default async function Page() {
  const user = await getUserMeLoader();
  const transactions = await fetchTransactions();

  return <TransactionsClient user={user.data} transactions={transactions} />;
}
