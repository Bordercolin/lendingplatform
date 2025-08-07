// graphql/mutations.ts
import { gql } from "graphql-request";

export const CREATE_ITEM_MUTATION = gql`
  mutation CreateItem($data: ItemInput!) {
    createItem(data: $data) {
      name
      categories {
        name
      }
      description
      price
      available
      owner {
        documentId
      }
    }
  }
`;

export const UPDATE_TRANSACTION_STATUS = gql`
  mutation UpdateTransactionStatus(
    $documentId: ID!
    $return_status: ENUM_TRANSACTION_RETURN_STATUS!
  ) {
    updateTransaction(
      documentId: $documentId
      data: { return_status: $return_status }
    ) {
      documentId
      return_status
    }
  }
`;

// graphql/mutations.ts
export const CREATE_TRANSACTION_MUTATION = gql`
  mutation CreateTransaction($data: TransactionInput!) {
    createTransaction(data: $data) {
      documentId
      borrower_id {
        documentId
      }
      owner_id {
        documentId
      }
      item {
        documentId
      }
      return_status
      start_date
      end_date
    }
  }
`;
