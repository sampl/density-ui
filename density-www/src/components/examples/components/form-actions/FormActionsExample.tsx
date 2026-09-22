import { Button, FormActions } from "density-base-ui";

export default function FormActionsExample() {
  return (
    <FormActions>
      <Button type="button">Cancel</Button>
      <Button emphasis="primary" type="button">
        Save changes
      </Button>
    </FormActions>
  );
}
