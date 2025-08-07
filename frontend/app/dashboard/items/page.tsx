import { getUserMeLoader } from "@/data/services/get-user-me-loader";
import { Item } from "@/app/types/Item";
import { gql, request } from "graphql-request";
import Link from "next/link";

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

  console.log(await getUserMeLoader());

  console.log("Fetching items from URL:", url);

  const response: { items: Item[] } = await request(url, query, headers);
  return response.items;
}

export default async function Dashboard() {
  const items = await fetchItems();
  const user = await getUserMeLoader();
  console.log("User data from dashboard:", user.data.role.type);
  console.log("Items from dashboard:", items);

  const availableItems = items.filter(
    (item) => item.owner.documentId !== user.data.documentId
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="bg-white p-4 rounded shadow-md">
        <h2 className="text-xl font-semibold mb-2 text-black">
          Items available for borrowing
        </h2>
        <ul className="space-y-4">
          {availableItems.map((item) => (
            <li key={item.name} className="border-b pb-2">
              <a href={`/dashboard/items/${item.documentId}`}>
                <h3 className="text-lg font-medium">{item.name}</h3>
                <p className="text-gray-700">{item.description}</p>
                <p
                  className={`text-sm ${
                    item.available ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {item.available ? "Available" : "Not available"}
                </p>
              </a>
              <Link href={`/dashboard/items/borrow/${item.documentId}`}>
                <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                  Borrow
                </button>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
