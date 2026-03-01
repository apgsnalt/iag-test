import { useEffect, useState } from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableSortLabel,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  styled,
  tableCellClasses,
  tableSortLabelClasses,
} from "@mui/material";

// Types
type TableEmployeesColumns = 'firstName' | 'lastName' | 'address' | 'email' | 'phone';
type Order = 'asc' | 'desc';
interface EmployeesListQuery {
  id: number,
  code: string,
  firstName: string,
  lastName: string,
  address: string,
  email: string,
  phone: string,
  department: {
    code: string,
    description: string
  }
}
interface HeadCell {
  id: TableEmployeesColumns;
  label: string;
}

// Constants
const headCells: readonly HeadCell[] = [
  { id: 'firstName', label: 'First name' },
  { id: 'lastName', label: 'Last name' },
  { id: 'address', label: 'Address' },
  { id: 'email', label: 'Email' },
  { id: 'phone', label: 'Phone' },
]

export default function EmployeesListPage() {
  const [list, setList] = useState<EmployeesListQuery[]>([]);
  const [order, setOrder] = useState<Order>('desc');
  const [orderBy, setOrderBy] = useState<keyof Pick<EmployeesListQuery, TableEmployeesColumns>>('firstName');

  const handleRequestSort = (property: TableEmployeesColumns) => {
    // flip sorting order if column is selected again
    if (orderBy === property) {
      setOrder(order === 'asc' ? 'desc' : 'asc');
    } else {
      setOrder('desc');
    }
    setOrderBy(property);
  };

  const sortEmployees = (a: EmployeesListQuery, b: EmployeesListQuery) => {
    let dir = a[orderBy] < b[orderBy] ? -1 : 1;
    if (order === 'asc') {
      dir *= -1;
    }
    return dir;
  }

  useEffect(() => {
    fetch("/api/employees/list")
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setList(data as EmployeesListQuery[]);
      });
  }, []);


  // Render component
  return (
    <>
      <Typography variant="h4" sx={{ textAlign: "center", mt: 4, mb: 4 }}>
        Employees
      </Typography>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="Employees table">
          <TableHead>
            <TableRow>
              {headCells.map((el: HeadCell) => (
                <StyledTableHeadCell
                  key={el.id}
                  sortDirection={orderBy === el.id ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === el.id}
                    direction={orderBy === el.id ? order : 'asc'}
                    onClick={() => handleRequestSort(el.id)}
                  >
                    <span aria-label={`Column: ${el.label}`}>
                      {el.label}
                    </span>
                  </TableSortLabel>
                </StyledTableHeadCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {list
            .sort(sortEmployees)
            .map((row) => (
              <TableRow
                key={row.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell>{row.firstName}</TableCell>
                <TableCell>{row.lastName}</TableCell>
                <TableCell>{row.address}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.phone}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}

const StyledTableHeadCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    color: theme.palette.common.white,
    backgroundColor: theme.palette.primary.light,
  },
  [`& .${tableSortLabelClasses.root}`]: {
    'span': {
      color: theme.palette.common.white,
    },
    'svg': {
      fill: theme.palette.common.white,
    },
  },
}));
