import TableRowWithData from '../../molecules/TableRowWithData/TableRowWithData';

const Table = ({ columns = [], data = [] }) => {
  return (
    <div className="table-responsive my-3"> {/* Contenedor con scroll horizontal y margin vertical */}
      <table className="table table-striped table-hover"> {/* Bootstrap: tabla con filas alternadas y hover */}
        <thead className="table-light"> {/* Bootstrap para encabezado */}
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
