import {
  DashboardPageBlockDefinition,
  PaginatedListDataTable,
} from "@vendure/dashboard";
import { graphql } from "@/gql";

import React, { useState } from "react";
import { ColumnFiltersState, SortingState } from "@tanstack/react-table";

const listingQuery = graphql(`
  query GetList($options: ProductListOptions) {
    products(options: $options) {
      items {
          id
          name
      }
      totalItems
    }
  }
`);

const deleteDocument = graphql(`
  mutation DeleteItem($id: ID!) {
    deleteProduct(id: $id) {
      result
      message
    }
  }
`);

export const testBlock: DashboardPageBlockDefinition = {
  id: "product-variant-suppliers",
    title: "List of Products",
  location: {
    pageId: "product-variant-detail",
    column: "main",
    position: {
      blockId: "stock",
      order: "after",
    },
  },
  shouldRender: (context) => {
    return context.entity.id ?? false;
  },
  component: ({ context }) => {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [filters, setFilters] = useState<ColumnFiltersState>([]);

    return (
      <PaginatedListDataTable
        listQuery={listingQuery}
        deleteMutation={deleteDocument}
        page={page}
        itemsPerPage={pageSize}
        sorting={sorting}
        columnFilters={filters}
        onPageChange={(_, page, perPage) => {
          setPage(page);
          setPageSize(perPage);
        }}
        onSortChange={(_, sorting) => {
          setSorting(sorting);
        }}
        onFilterChange={(_, filters) => {
          setFilters(filters);
        }}
      />
    );
  },
};
