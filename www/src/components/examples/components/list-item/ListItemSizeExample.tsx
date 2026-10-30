import { ListItem, View } from "density-ui/react";

export default function ListItemSizeExample() {
  return (
    <View gap="sm" layout="grid" padding={false}>
      <ListItem
        size="2xs"
        subtitle="Updated 2 minutes ago"
        title="Product analytics"
      />
      <ListItem
        size="xs"
        subtitle="Updated 2 minutes ago"
        title="Product analytics"
      />
      <ListItem
        size="sm"
        subtitle="Updated 2 minutes ago"
        title="Product analytics"
      />
      <ListItem
        size="md"
        subtitle="Updated 2 minutes ago"
        title="Product analytics"
      />
      <ListItem
        size="lg"
        subtitle="Updated 2 minutes ago"
        title="Product analytics"
      />
      <ListItem
        size="xl"
        subtitle="Updated 2 minutes ago"
        title="Product analytics"
      />
      <ListItem
        size="2xl"
        subtitle="Updated 2 minutes ago"
        title="Product analytics"
      />
      <ListItem
        size="3xl"
        subtitle="Updated 2 minutes ago"
        title="Product analytics"
      />
    </View>
  );
}
