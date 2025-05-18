import './style.css';

const TableCell = ({ type = 'data', children }) => {
  const Tag = type === 'header' ? 'th' : 'td';
  return (
    <Tag className={`table-cell ${type}`}>
      {children}
    </Tag>
  );
};

export default TableCell;
