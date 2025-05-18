const TableCell = ({ type = 'data', children }) => {
  const Tag = type === 'header' ? 'th' : 'td';
  return (
    <Tag className={`tableCell ${type}`}>
      {children}
    </Tag>
  );
};

export default TableCell;
