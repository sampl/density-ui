import { Badge, type DataTableColumn } from "density-ui/react";

export type Employee = {
  id: string;
  name: string;
  apps: number;
  status: "Active" | "Pending";
};
export const rows: Employee[] = [
  { id: "maya", name: "Maya Chen", apps: 12, status: "Active" },
  { id: "leo", name: "Leo Martin", apps: 3, status: "Pending" },
  { id: "amy", name: "Amy Patel", apps: 16, status: "Active" },
  { id: "noah", name: "Noah Wilson", apps: 7, status: "Pending" },
  { id: "sara", name: "Sara Kim", apps: 11, status: "Active" },
];
export const columns: DataTableColumn<Employee>[] = [
  { id: "name", header: "Employee", accessor: (employee) => employee.name },
  {
    id: "apps",
    header: "Apps",
    accessor: (employee) => employee.apps,
    cell: (employee) => `${employee.apps} apps`,
  },
  {
    id: "status",
    header: "Status",
    accessor: (employee) => employee.status,
    cell: (employee) => (
      <Badge color={employee.status === "Pending" ? "warning" : "success"}>
        {employee.status}
      </Badge>
    ),
  },
];
export const getRowId = (employee: Employee) => employee.id;
