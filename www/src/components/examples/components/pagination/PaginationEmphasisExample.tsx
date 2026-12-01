import { useState } from "react";
import { Pagination, View } from "density-ui/react";

const treatments = [
  { appearance: "filled", emphasis: "primary" },
  { appearance: "filled", emphasis: "secondary" },
  { appearance: "outline", emphasis: "primary" },
  { appearance: "ghost", emphasis: "primary" },
  { appearance: "ghost", emphasis: "secondary" },
  { appearance: "ghost", emphasis: "tertiary" },
] as const;

export default function PaginationEmphasisExample() {
  const [pagesByTreatment, setPagesByTreatment] = useState<
    Record<string, number>
  >({});

  return (
    <View padding="md">
      {treatments.map(({ appearance, emphasis }) => (
        <Pagination
          key={`${emphasis} ${appearance}`}
          appearance={appearance}
          emphasis={emphasis}
          onPageChange={(page) =>
            setPagesByTreatment((currentPages) => ({
              ...currentPages,
              [`${emphasis} ${appearance}`]: page,
            }))
          }
          page={pagesByTreatment[`${emphasis} ${appearance}`] ?? 2}
          paginationStyle="numberList"
          totalPages={5}
        />
      ))}
    </View>
  );
}
