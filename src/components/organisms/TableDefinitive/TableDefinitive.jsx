import React from 'react';

const TableDefinitive = ({
  title,
  columns,
  data,
  actions = [],
  onAdd,
  searchConfig,
  paginationConfig,
  addLabel,
}) => {
  return (
    <div className="container py-4">
      {/* Título y botón agregar */}
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h1 className="h3 m-0">{title}</h1>
        {onAdd && (
          <button
            className="btn"
            style={{ backgroundColor: '#7C0000', color: 'white' }}
            onClick={onAdd}
          >
            + {addLabel ?? `Agregar ${title.replace('Lista de', '').replace('Administrar', '').trim()}`}
          </button>
        )}
      </div>

      {/* Buscador */}
      {searchConfig && (
        <div className="d-flex gap-2 mb-3 flex-wrap">
          <input
            type="text"
            className="form-control"
            placeholder={searchConfig.placeholder || 'Buscar…'}
            value={searchConfig.value}
            onChange={(e) => searchConfig.onChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && searchConfig.onSearch()}
            style={{ minWidth: '250px' }}
          />
          <button className="btn btn-secondary" onClick={searchConfig.onSearch}>
            Buscar
          </button>
        </div>
      )}

      {/* Tabla */}
      <div className="table-responsive">
        <table className="table table-bordered">
          <thead>
            <tr>
              {columns.map((col, index) => (
                <th
                  key={index}
                  style={{ backgroundColor: '#7C0000', color: 'white' }}
                >
                  {col.header}
                </th>
              ))}
              {actions.length > 0 && (
                <th style={{ backgroundColor: '#7C0000', color: 'white' }}>
                  Acciones
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (actions.length > 0 ? 1 : 0)}
                  className="text-center"
                >
                  No hay datos disponibles.
                </td>
              </tr>
            ) : (
              data.map((item, idx) => (
                <tr key={idx}>
                  {columns.map((col, colIdx) => (
                    <td key={colIdx}>
                      {typeof col.accessor === 'function'
                        ? col.accessor(item, idx)
                        : item[col.accessor]}
                    </td>
                  ))}
                  {actions.length > 0 && (
                    <td>
                      {actions.map((action, actIdx) => (
                        <button
                          key={actIdx}
                          className={`btn btn-sm ${action.className} me-2`}
                          onClick={() => action.onClick(item)}
                        >
                          {action.label}
                        </button>
                      ))}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      {paginationConfig && (
        <div className="d-flex justify-content-between align-items-center mt-3">
          {paginationConfig.hasPrev ? (
            <button
              className="btn btn-outline-primary"
              onClick={paginationConfig.onPrev}
            >
              &larr; Anterior
            </button>
          ) : (
            <div />
          )}
          <span>
            Página {paginationConfig.currentPage + 1} de{' '}
            {paginationConfig.totalPages}
          </span>
          {paginationConfig.hasNext ? (
            <button
              className="btn btn-outline-primary"
              onClick={paginationConfig.onNext}
            >
              Siguiente &rarr;
            </button>
          ) : (
            <div />
          )}
        </div>
      )}
    </div>
  );
};

export default TableDefinitive;
