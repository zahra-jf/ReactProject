import Table from "../../../common/Table";
import TableCell from "../../../common/Table/TableCell";
import TableRow from "../../../common/Table/TableRow";
import TableBody from "../../../common/Table/TableBody";
import TableHead from "../../../common/Table/TableHead";
import TableToolbar from "../../../common/Table/TableToolbar";

const ModeratorProductsTable = () => {
  return (
    <Table>
      <TableToolbar useFlexBetween>
        <div>
          <h2 className="font-black text-lg text-zinc-800">تمامی محصولات</h2>
        </div>
      </TableToolbar>

      <TableHead>
        <TableRow className="">
          <TableCell>شناسه</TableCell>
          <TableCell>عنوان</TableCell>
          <TableCell>مبلغ</TableCell>
          <TableCell>وضعیت</TableCell>
        </TableRow>
      </TableHead>

      <TableBody className="text-zinc-600 *:h-16! font-medium text-xs!">
        <TableRow>
          <TableCell>12</TableCell>
          <TableCell>مک‌‌بوک ۲۰۲۵</TableCell>
          <TableCell>{400_000_000} تومان</TableCell>
          <TableCell>فعال</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default ModeratorProductsTable;
