import { Category } from "@/app/types/Category";
import { Item } from "@/app/types/Item";

import { gql, request } from "graphql-request";

interface ItemDetailProps {
  params: {
    id: string;
  };
}

const baseURL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

async function fetchItem(id: string): Promise<Item> {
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

  console.log("id:", id);

  const variables = { documentId: id };
  const token = process.env.NEXT_PUBLIC_TEST_STRAPI_TOKEN;

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  console.log("Headers:", headers);
  console.log("Variables:", variables);

  const response: { item: Item } = await request(
    baseURL + `/graphql?timestamp=${Date.now()}`,
    query,
    variables,
    headers
  );
  return response.item;
}

export default async function ItemDetail({ params }: ItemDetailProps) {
  const { id } = params;
  const item = await fetchItem(id.toString());

  console.log("Item from item detail:", item);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">Item name: {item.name}</h1>

      <div className="mb-4">
        {item.images.map((img, index) => (
          <div key={index} className="mb-2">
            <img
              src={`${baseURL}${img.url}`}
              alt={img.name || "Item image"}
              className="rounded-lg w-full h-auto"
            />
          </div>
        ))}
      </div>

      <p className="text-gray-700 mb-2">Item description: {item.description}</p>
      <p className="text-gray-700 mb-2">Item owner: {item.owner.username}</p>
      <p className="text-gray-700 mb-2">
        Item categories:{" "}
        {item.categories.map((category: Category) => (
          <span
            key={category.name}
            className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2"
          >
            {category.name}
          </span>
        ))}
      </p>
      <p
        className={`text-sm font-semibold ${
          item.available ? "text-green-500" : "text-red-500"
        }`}
      >
        {item.available ? "Available" : "Not available"}
      </p>
    </div>
  );
}
