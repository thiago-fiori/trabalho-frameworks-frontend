import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Container, Typography, TextField, Button, MenuItem, Box } from '@mui/material';

function CadastroTarefaPage() {
    const navigate = useNavigate();
    const [titulo, setTitulo] = useState('');
    const [descricao, setDescricao] = useState('');
    const [dataPrazo, setDataPrazo] = useState('');
    const [categoriaId, setCategoriaId] = useState('');
    const [categorias, setCategorias] = useState([]);

    // Busca as categorias para preencher o menu de seleção
    useEffect(() => {
        api.get('/categorias')
            .then(response => setCategorias(response.data))
            .catch(error => console.error("Erro ao buscar categorias", error));
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        const novaTarefa = {
            titulo,
            descricao,
            dataPrazo,
            categoria: { id: categoriaId } // Envia o objeto categoria com o ID selecionado
        };

        api.post('/tarefas', novaTarefa)
            .then(() => {
                alert('Tarefa cadastrada com sucesso!');
                navigate('/'); // Volta para a lista
            })
            .catch(error => {
                console.error("Erro ao salvar", error);
                alert("Erro ao salvar tarefa.");
            });
    };

    return (
        <Container maxWidth="sm" style={{ marginTop: '2rem' }}>
            <Typography variant="h4" gutterBottom>Nova Tarefa</Typography>
            <form onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    label="Título"
                    margin="normal"
                    value={titulo}
                    onChange={e => setTitulo(e.target.value)}
                    required
                />
                <TextField
                    fullWidth
                    label="Descrição"
                    margin="normal"
                    multiline
                    rows={3}
                    value={descricao}
                    onChange={e => setDescricao(e.target.value)}
                />
                <TextField
                    fullWidth
                    label="Data do Prazo"
                    type="date"
                    margin="normal"
                    InputLabelProps={{ shrink: true }}
                    value={dataPrazo}
                    onChange={e => setDataPrazo(e.target.value)}
                />
                
                <TextField
                    select
                    fullWidth
                    label="Categoria"
                    margin="normal"
                    value={categoriaId}
                    onChange={e => setCategoriaId(e.target.value)}
                    required
                >
                    {categorias.map((cat) => (
                        <MenuItem key={cat.id} value={cat.id}>
                            {cat.nome}
                        </MenuItem>
                    ))}
                </TextField>

                <Box mt={2}>
                    <Button type="submit" variant="contained" color="primary" fullWidth>
                        Salvar Tarefa
                    </Button>
                </Box>
            </form>
        </Container>
    );
}

export default CadastroTarefaPage;