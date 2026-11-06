import { useState } from "react";
import { Pagination, View } from "density-ui/react";

const paginationEmphases = [
  "primary",
  "secondary",
  "outline",
  "ghost-primary",
  "ghost-secondary",
  "ghost-tertiary",
] as const;

export default function PaginationEmphasisExample() {
  const [pagesByEmphasis, setPagesByEmphasis] = useState<
    Record<string, number>
  >({});

  return (
    <View>
      {paginationEmphases.map((emphasis) => (
        <Pagination
          key={emphasis}
          emphasis={emphasis}
          onPageChange={(page) =>
            setPagesByEmphasis((currentPages) => ({
              ...currentPages,
              [emphasis]: page,
            }))
          }
          page={pagesByEmphasis[emphasis] ?? 2}
          paginationStyle="numberList"
          totalPages={5}
        />
      ))}
    </View>
  );
}
