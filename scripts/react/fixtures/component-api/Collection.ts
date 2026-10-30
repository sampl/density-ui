export type CollectionProps = {
  items: readonly { id: string; label: string }[];
  onSelect?: (itemId: string) => void;
};

export function Collection({ items, onSelect }: CollectionProps) {
  return { items, onSelect };
}
