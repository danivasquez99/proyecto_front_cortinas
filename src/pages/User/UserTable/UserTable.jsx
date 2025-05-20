import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import TextField from '@mui/material/TextField';
import { Box } from '@mui/material';
import { getUsersService, deleteUserService } from "../../../services/User_Services.ts";

const columns = [
    { id: 'seq', label: 'ID', minWidth: 50 },
    { id: 'name', label: 'Nombre completo', minWidth: 170 },
    { id: 'birthdate', label: 'Fecha de nacimiento', minWidth: 170 },
    { id: 'email', label: 'Correo Electrónico', minWidth: 170 },
    {
        id: 'isActive',
        label: 'Activo',
        minWidth: 50,
        format: (value) => value ? 'Sí' : 'No'
    },
    { id: 'actions', label: 'Acciones', minWidth: 100, align: 'right' },
];

const UserTable = () => {
    const [allUsers, setAllUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchAllUsers();
    }, []);

    const fetchAllUsers = () => {
        getUsersService(0, 1000)
            .then(response => {
                console.log('API response:', response);
                if (response && Array.isArray(response.data)) {
                    setAllUsers(response.data);
                } else {
                    console.error('Unexpected response structure:', response);
                }
            }).catch(error => {
                console.error('Error fetching users:', error);
            });
    };

    const filterAndPaginateUsers = useCallback(() => {
        let filtered = allUsers;
        if (searchTerm !== '') {
            filtered = allUsers.filter(user =>
                user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        const paginated = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
        setFilteredUsers(paginated);
    }, [allUsers, searchTerm, page, rowsPerPage]);

    useEffect(() => {
        filterAndPaginateUsers();
    }, [filterAndPaginateUsers]);

    const handleDelete = (id) => {
        deleteUserService(id)
        .then((response) => {
            console.log(response);
            if(response){
                fetchAllUsers();
            }     
        }).catch(error => console.error('Error deleting user:', error));
    };

    const handleEdit = (idUser) => {
        navigate(`/update-user/${idUser}`);
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };

    const handleSearch = (event) => {
        setSearchTerm(event.target.value);
    };

    return (
        <Paper sx={{ width: '100%', overflow: 'hidden' }}>
            <Box sx={{ padding: 2 }}>
                <TextField
                    fullWidth
                    label="Buscar"
                    variant="outlined"
                    value={searchTerm}
                    onChange={handleSearch}
                />
            </Box>
            <TableContainer sx={{ maxHeight: 440 }}>
                <Table stickyHeader aria-label="sticky table">
                    <TableHead>
                        <TableRow>
                            {columns.map((column) => (
                                <TableCell
                                    key={column.id}
                                    align={column.align}
                                    style={{ minWidth: column.minWidth }}
                                >
                                    {column.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredUsers.map((user, index) => (
                            <TableRow hover role="checkbox" tabIndex={-1} key={user.idUser}>
                                {columns.map((column) => {
                                    if (column.id === 'actions') {
                                        return (
                                            <TableCell key={column.id} align={column.align}>
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    onClick={() => handleEdit(user.idUser)}
                                                    startIcon={<EditIcon />}
                                                >
                                                    Editar
                                                </Button>
                                                <Button
                                                    variant="contained"
                                                    color="secondary"
                                                    onClick={() => handleDelete(user.idUser)}
                                                    startIcon={<DeleteIcon />}
                                                >
                                                    Eliminar
                                                </Button>
                                            </TableCell>
                                        );
                                    }
                                    const value = column.id === 'seq' ? index + 1 + page * rowsPerPage : user[column.id];
                                    return (
                                        <TableCell key={column.id} align={column.align}>
                                            {column.format ? column.format(value) : value}
                                        </TableCell>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25, 100]}
                component="div"
                count={allUsers.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </Paper>
    );
};

export default UserTable;

