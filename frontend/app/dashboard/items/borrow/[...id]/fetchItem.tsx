// app/borrow/fetchItem.ts
import { gql, request } from "graphql-request";
import { Item } from "@/app/types/Item";


const baseURL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

export async function fetchItem(id: string): Promise<Item> {
  const query = gql`
    query Item($documentId: ID!) {
      item(documentId: $documentId) {
        documentId
        available
        name
        owner {
          documentId
          username
        }
        description
        categories {
          name
        }
        images {
          image {
            name
            url
          }
        }
      }
    }
  `;

  const variables = { documentId: id.toString() };
  const token = process.env.NEXT_PUBLIC_TEST_STRAPI_TOKEN;

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const response: { item: Item } = await request(
    `${baseURL}/graphql?timestamp=${Date.now()}`,
    query,
    variables,
    headers
  );
  return response.item;
}
