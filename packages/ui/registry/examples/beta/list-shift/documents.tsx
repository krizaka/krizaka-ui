import { ListShift } from "@krizaka/ui/beta/list-shift";
import { DataTable } from "@krizaka/ui/data-table";

const documents = [
  { id: "d1", title: "Lease, 12 Main Street", pages: 14 },
  { id: "d2", title: "Home insurance", pages: 32 },
  { id: "d3", title: "Tax notice 2026", pages: 3 },
  { id: "d4", title: "Certificate of location", pages: 8 },
];

// Sort by a column: each row slides to its new place. Nothing to call: ListShift watches the table.
export default function ListShiftDocuments() {
  return (
    <ListShift className="w-full max-w-xl">
      <DataTable
        caption="Documents"
        rows={documents}
        getRowId={(d) => d.id}
        columns={[
          { id: "title", header: "Title", sortable: true, card: "title", value: (d) => d.title },
          { id: "pages", header: "Pages", sortable: true, align: "end", value: (d) => d.pages },
        ]}
      />
    </ListShift>
  );
}
