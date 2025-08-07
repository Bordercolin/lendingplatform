// pages/api/submit.ts

import { NextApiRequest, NextApiResponse } from "next";
import { request } from "graphql-request";
import { CREATE_TRANSACTION_MUTATION } from "@/app/graphql/mutations";

const baseURL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  // Parse the request body as form data
  const { borrower_id, owner, item, status, start_date, end_date } = req.body;

  const mutationData = {
    borrower_id,
    owner_id: owner,
    item,
    return_status: status,
    start_date: new Date(start_date).toISOString(),
    end_date: new Date(end_date).toISOString(),
  };

  const token = process.env.NEXT_PUBLIC_TEST_STRAPI_TOKEN;
  const headers = {
    Authorization: `Bearer ${token}`,
  };

  try {
    const response = await request(
      `${baseURL}/graphql`,
      CREATE_TRANSACTION_MUTATION,
      { data: mutationData },
      headers
    );
    res.status(200).json(response);
  } catch (error) {
    console.error("Error creating transaction:", error);
    res.status(500).json({ error: "Error creating transaction" });
  }
}
