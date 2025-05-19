import TableRow from '../../atoms/TableRow/TableRow';
import TableCell from '../../atoms/TableCell/TableCell';

/**
 * Componente que representa una fila de tabla compuesta por celdas.
 * @param {Array} values - Lista de valores a mostrar en las celdas.
 * @param {Boolean} isHeader - Si es true, renderiza las celdas como encabezados (<th>).
 */
const TableRowWithData = ({ values = [], isHeader = false }) => {
  return (
    <TableRow>
      {values.map((val, idx) => (
        <TableCell key={idx} type={isHeader ? 'header' : 'data'}>
          {val}
        </TableCell>
      ))}
    </TableRow>
  );
};

export default TableRowWithData;
