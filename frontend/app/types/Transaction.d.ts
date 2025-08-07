

export interface User {
  username: string;
  documentId: string;
}

export interface Item {
  documentId: string;
  name: string;
  price: number;
}

export interface Transaction {
  borrower_id: User;
  item: Item;
  start_date: string; // ISO 8601 format date string
  owner_id: User;
  return_status: string; // e.g., "requested"
  end_date: string; // ISO 8601 format date string
  documentId: string;
}

export interface TransactionsData {
  transactions: Transaction[];
}