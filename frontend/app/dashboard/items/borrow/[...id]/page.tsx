import { getUserMeLoader } from "@/data/services/get-user-me-loader";
import { fetchItem } from "./fetchItem";
import BorrowClient from "./BorrowClient";

export default async function Borrow({ params }: { params: { id: string } }) {
  const itemId = params.id;
  const item = await fetchItem(itemId);
  const user = await getUserMeLoader();

  return <BorrowClient user={user.data} item={item} />;
}
