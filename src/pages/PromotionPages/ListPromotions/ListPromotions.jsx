import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayout from '../../../components/templates/DefaultLayout';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import { fetchPromotions, deletePromotion } from '../../../services/PromotionService';

const ListPromotions = () => {
    const [promotions, setPromotions] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredPromotions, setFilteredPromotions] = useState([]);
    const navigate = useNavigate();
    /*
        Valores para el manejo de la paginación
    */
    const [page, setPage] = useState(0);
    const itemsPerPage = 5;
    const hasPrev = page > 0;
    const hasNext = (page + 1) * itemsPerPage < filteredPromotions.length;
    const pagedPromotions = filteredPromotions.slice(
        page * itemsPerPage,
        (page + 1) * itemsPerPage
    );

    const loadPromotions = async () => {
        const result = await fetchPromotions();
        setPromotions(result);
        setFilteredPromotions(result);
    };

    useEffect(() => {
        loadPromotions();
    }, []);

    const handleSearchPromotions = () => {
        const filtered = promotions.filter(p =>
            p.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredPromotions(filtered);
        setPage(0);
    };

    /*
    const promotionData = pagedPromotions.map((promotion, index) => [
        page * itemsPerPage + index + 1,
        promotion.title,
        promotion.discount.toString() ?? 'N/A',
        promotion.startDate ?? 'N/A',
        promotion.endDate ?? 'N/A',
        promotion.creationDate ?? 'N/A',
        promotion.imageUrl ? (
            <img
                src={promotion.imageUrl}
                alt={promotion.title}
                style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
            />
        ) : (
            <span>Sin imagen</span>
        ),
        <ActionButtons
            key={promotion.idPromotion}
            id={promotion.idPromotion}
            type="promotions"
            onSuccess={loadPromotions}
        />
    ]);
    */

    const handleDelete = async (idPromotion) => {
        try {
            await deletePromotion(idPromotion);
            await loadPromotions();
        } catch (error) {
            console.error('Error eliminando la promoción:', error);
        }
    };
    return (
        <DefaultLayout>
            <div className="container py-4">
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                    <h1 className="h3 m-0">Lista de Promociones</h1>

                    <div className="d-flex gap-2">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Buscar promoción..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button className="btn btn-secondary" onClick={handleSearchPromotions}>
                            Buscar
                        </button>
                        <button
                            type="button"
                            className="btn btn-primary px-4"
                            style={{ minWidth: '200px' }}
                            onClick={() => navigate('/promotions/create')}
                        >
                            <i className="bi bi-plus-lg me-2" />
                            Agregar Promoción
                        </button>
                    </div>
                </div>


                <div className="table-responsive">
                    <table className="table table-striped table-bordered">
                        <thead className="table-dark">
                            <tr>
                                <th>#</th>
                                <th>Titulo</th>
                                <th>Descuento</th>
                                <th>Inicio</th>
                                <th>Fin</th>
                                <th>Fecha de creación</th>
                                <th>Imagen</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pagedPromotions.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center">
                                        No se encontraron promociones registradas
                                    </td>
                                </tr>
                            ) : (
                                pagedPromotions.map((promotion, index) => (
                                    <tr key={`${page}-${index}`}>
                                        <td>{page * itemsPerPage + index + 1}</td>
                                        <td>{promotion.title}</td>
                                        <td>{promotion.discount.toString()}</td>
                                        <td>
                                            {new Date(promotion.startDate).toLocaleDateString('es-CR')}
                                        </td>
                                        <td>
                                            {new Date(promotion.endDate).toLocaleDateString('es-CR')}
                                        </td>
                                        <td>
                                            {new Date(promotion.createdAt).toLocaleDateString('es-CR')}
                                        </td>
                                        <td>
                                            {promotion.imageUrl ? (
                                                <img
                                                    src={`${promotion.imageUrl}?v=${promotion.updatedAt || Date.now()}`}

                                                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                                                />
                                            ) : (
                                                <span>Sin imagen</span>
                                            )}
                                        </td>
                                        <td>
                                            <button
                                                className="btn btn-sm btn-outline-secondary me-2"
                                                onClick={() =>
                                                    navigate(`/promotions/edit/${promotion.idPromotion}`)
                                                }
                                            >
                                                <i className="fas fa-edit me-1"></i> Editar
                                            </button>
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => handleDelete(promotion.idPromotion)}
                                            >
                                                <i className="fas fa-trash-alt me-1"></i> Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="d-flex justify-content-between align-items-center mt-3">
                    {hasPrev ? (
                        <button className="btn btn-outline-primary" onClick={() => setPage(page - 1)}>
                            &larr; Anterior
                        </button>
                    ) : <div />}
                    <span>Página {page + 1} de {Math.ceil(filteredPromotions.length / itemsPerPage)}</span>
                    {hasNext ? (
                        <button className="btn btn-outline-primary" onClick={() => setPage(page + 1)}>
                            Siguiente &rarr;
                        </button>
                    ) : <div />}
                </div>
            </div>
        </DefaultLayout>
    );
}

export default ListPromotions;