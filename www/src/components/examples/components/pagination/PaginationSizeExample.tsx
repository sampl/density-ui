import { useState } from "react";
import { Pagination, View } from "density-ui/react";

const paginationSizes = [
  "2xs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
] as const;

export default function PaginationSizeExample() {
  const [pagesBySize, setPagesBySize] = useState<Record<string, number>>({});

  return (
    <View>
      {paginationSizes.map((size) => (
        <Pagination
          key={size}
          onPageChange={(page) =>
            setPagesBySize((currentPages) => ({
              ...currentPages,
              [size]: page,
            }))
          }
          page={pagesBySize[size] ?? 2}
          showNumbers
          size={size}
          totalPages={5}
        />
      ))}
    </View>
  );
}
