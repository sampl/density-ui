import { Button, AlertDialog, View } from "density-ui/react";

export default function AlertDialogSizeExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <AlertDialog
        trigger={<Button type="button">2xs</Button>}
        size="2xs"
        title="Alert dialog"
        subtitle="Extra extra small"
      />
      <AlertDialog
        trigger={<Button type="button">xs</Button>}
        size="xs"
        title="Alert dialog"
        subtitle="Extra small"
      />
      <AlertDialog
        trigger={<Button type="button">sm</Button>}
        size="sm"
        title="Alert dialog"
        subtitle="Small"
      />
      <AlertDialog
        trigger={<Button type="button">md</Button>}
        size="md"
        title="Alert dialog"
        subtitle="Medium"
      />
      <AlertDialog
        trigger={<Button type="button">lg</Button>}
        size="lg"
        title="Alert dialog"
        subtitle="Large"
      />
      <AlertDialog
        trigger={<Button type="button">xl</Button>}
        size="xl"
        title="Alert dialog"
        subtitle="Extra large"
      />
      <AlertDialog
        trigger={<Button type="button">2xl</Button>}
        size="2xl"
        title="Alert dialog"
        subtitle="Extra extra large"
      />
      <AlertDialog
        trigger={<Button type="button">3xl</Button>}
        size="3xl"
        title="Alert dialog"
        subtitle="Three extra large"
      />
    </View>
  );
}
