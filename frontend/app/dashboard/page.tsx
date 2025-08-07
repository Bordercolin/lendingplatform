import { getUserMeLoader } from "@/data/services/get-user-me-loader";
import Link from "next/link";


export default async function Dashboard() {
  const user = await getUserMeLoader();

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
     
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-blue-700">Welcome to the Dashboard, {user.data?.username}!</h1>
        <p className="text-gray-700 mt-2">Manage your items, view transactions, and borrow available items.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <div className="bg-white rounded-lg shadow-md p-6 flex flex-col justify-between">
          <h2 className="text-xl font-semibold text-gray-800">My Items</h2>
          <p className="text-gray-600 mt-2">View and manage the items you own and their availability status.</p>
          <Link href="/dashboard/my-items">
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-150 ease-in-out">
              Go to My Items
            </button>
          </Link>
        </div>

       
        <div className="bg-white rounded-lg shadow-md p-6 flex flex-col justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Available Items</h2>
          <p className="text-gray-600 mt-2">Browse items available for borrowing from other users.</p>
          <Link href="/dashboard/all-items">
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-150 ease-in-out">
              View All Items
            </button>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 flex flex-col justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Transactions</h2>
          <p className="text-gray-600 mt-2">Check the details of ongoing and past transactions.</p>
          <Link href="/dashboard/transactions">
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-150 ease-in-out">
              View Transactions
            </button>
          </Link>
        </div>
      </div>

     

    </div>
  );
}
