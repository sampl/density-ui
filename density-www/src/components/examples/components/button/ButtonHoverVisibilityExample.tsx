import { Button, ListItem, View } from "density-base-ui";

export default function ButtonHoverVisibilityExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ListItem
        as="div"
        title="Release notes"
        childrenEnd={
          <Button hoverVisibility="hover" size="sm" type="button">
            View
          </Button>
        }
      />
    </View>
  );
}
