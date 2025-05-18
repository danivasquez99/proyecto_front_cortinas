import TableRowWithData from '../../molecules/TableRowWithData/TableRowWithData';
import './Table.css';

const Table = ({ columns = [], data = [] }) => {
  return (
    <div className="tableContainer">
      <table className="customTable">
        <thead>
          <TableRowWithData values={columns} isHeader />
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <TableRowWithData key={idx} values={row} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
