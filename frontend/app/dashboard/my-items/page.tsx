import { getUserMeLoader } from "@/data/services/get-user-me-loader";
import { Item } from "@/app/types/Item";
import { gql, request } from "graphql-request";

const baseURL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

async function fetchItems(): Promise<Item[]> {
  const query = gql`
    query Items {
      items {
        documentId
        available
        name
        owner {
          documentId
          username
        }
        description
      }
    }
  `;

  const token = process.env.NEXT_PUBLIC_TEST_STRAPI_TOKEN;
  const url = `${baseURL}/graphql?timestamp=${Date.now()}`;
  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const response: { items: Item[] } = await request(url, query, headers);
  return response.items;
}

export default async function MyItems() {
  // Fetch user and items data
  const user = await getUserMeLoader();
  const items = await fetchItems();

  // Filter items by the current user's document ID
  const myItems = items.filter(
    (item) => item.owner.documentId === user.data.documentId
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        My Items
      </h1>

      {myItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myItems.map((item) => (
            <div
              key={item.documentId}
              className="bg-white shadow-md rounded-lg p-6"
            >
              <h2 className="text-xl font-semibold text-gray-800">
                {item.name}
              </h2>
              <p className="text-gray-600 mt-2">{item.description}</p>
              <p className="text-sm text-gray-500 mt-4">
                Owner: {item.owner.username}
              </p>
              <p
                className={`text-sm mt-2 ${
                  item.available ? "text-green-600" : "text-red-600"
                }`}
              >
                {item.available ? "Available" : "Not Available"}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 text-lg">
          You don’t have any items.
        </p>
      )}
    </div>
  );
}
