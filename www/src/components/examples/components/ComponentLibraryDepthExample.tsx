import {
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  ButtonGroup,
  CheckboxGroup,
  Input,
  List,
  Pagination,
  RadioGroup,
  Select,
  Slider,
  Spinner,
  Switch,
  Textarea,
  View,
} from "density-ui/react";
import { AlignCenter, AlignLeft, AlignRight, FileText } from "lucide-react";

const selectListItems = [{ label: "select list", value: "select-list" }];

export default function ComponentLibraryDepthExample() {
  return (
    <View align="start" gap="md" orientation="horizontal" padding={false} wrap>
      <Avatar alt="avatar" fallback="AB" />
      <Badge>Badge</Badge>
      <Breadcrumb
        items={[
          { label: "Home" },
          { label: "Components" },
          { label: "Breadcrumb" },
        ]}
      />
      <Button type="button">Button</Button>
      <ButtonGroup aria-label="button group">
        <Button square aria-label="align left" type="button">
          <AlignLeft aria-hidden="true" size={16} strokeWidth={1.75} />
        </Button>
        <Button square aria-label="align center" type="button">
          <AlignCenter aria-hidden="true" size={16} strokeWidth={1.75} />
        </Button>
        <Button square aria-label="align right" type="button">
          <AlignRight aria-hidden="true" size={16} strokeWidth={1.75} />
        </Button>
      </ButtonGroup>
      <CheckboxGroup
        aria-label="checkbox group"
        defaultValue={["checkbox-group"]}
        items={[
          { label: "checkbox group", value: "checkbox-group" },
          { label: "second option", value: "second-option" },
        ]}
      />
      <RadioGroup
        aria-label="radio group"
        defaultValue="radio-group"
        items={[
          { label: "radio group", value: "radio-group" },
          { label: "second option", value: "second-option" },
        ]}
      />
      <View
        gap="md"
        orientation="horizontal"
        padding={false}
        style={{ flex: "1 1 24rem", width: "auto" }}
      >
        <Input aria-label="input" placeholder="input" />
        <Textarea aria-label="textarea" placeholder="textarea" rows={1} />
      </View>
      <List
        items={[
          {
            id: "example",
            label: "list item",
            subtitle: "subtitle",
            childrenStart: <FileText aria-hidden="true" size={16} />,
          },
        ]}
        style={{ flex: "1 1 16rem", width: "auto" }}
      />
      <Pagination onPageChange={() => undefined} page={2} totalPages={5} />
      <Select
        aria-label="select list"
        defaultValue="select-list"
        items={selectListItems}
      />
      <Slider aria-label="slider" defaultValue={65} />
      <Spinner />
      <Switch aria-label="switch" checked onCheckedChange={() => undefined} />
    </View>
  );
}
