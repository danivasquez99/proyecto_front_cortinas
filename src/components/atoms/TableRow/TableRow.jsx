import './style.css';

const TableRow = ({ children }) => {
  return (
    <tr className="table-row">
      {children}
    </tr>
  );
};

export default TableRow;
