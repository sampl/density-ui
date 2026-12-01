import { useState } from "react";
import { Pagination, Text, View } from "density-ui/react";

export default function PaginationStyleExample() {
  const [page, setPage] = useState(5);
  return (
    <View padding="md">
      <Text>Text label</Text>
      <Pagination
        onPageChange={setPage}
        page={page}
        paginationStyle="textLabel"
        totalPages={20}
      />
      <Text>Number list</Text>
      <Pagination
        onPageChange={setPage}
        page={page}
        paginationStyle="numberList"
        totalPages={20}
      />
      <Text>Dots</Text>
      <Pagination
        onPageChange={setPage}
        page={page}
        paginationStyle="dots"
        totalPages={20}
      />
    </View>
  );
}
