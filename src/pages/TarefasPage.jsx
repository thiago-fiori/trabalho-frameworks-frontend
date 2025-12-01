import { useEffect, useState } from 'react';
import api from '../services/api';
import { Container, Typography, Card, CardContent, Grid, Chip, Button, Box, CardActions, Checkbox, FormControlLabel } from '@mui/material';
import { Link } from 'react-router-dom';

function TarefasPage() {
    const [tarefas, setTarefas] = useState([]);

    const carregarTarefas = () => {
        api.get('/tarefas')
            .then(response => setTarefas(response.data))
            .catch(error => console.error("Erro ao buscar tarefas:", error));
    };

    useEffect(() => {
        carregarTarefas();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Tem certeza que deseja excluir?")) {
            api.delete(`/tarefas/${id}`).then(() => carregarTarefas());
        }
    };

    // --- NOVA FUNÇÃO: Marcar como Concluída (UPDATE) ---
    const handleConcluir = (tarefa) => {
        const tarefaAtualizada = { ...tarefa, concluida: !tarefa.concluida };
        
        // Chama o PUT que criamos no Backend
        api.put(`/tarefas/${tarefa.id}`, tarefaAtualizada)
            .then(() => carregarTarefas()) // Recarrega a tela para atualizar a cor
            .catch(error => alert("Erro ao atualizar tarefa."));
    };

    // --- NOVA FUNÇÃO: Formatar Data (YYYY-MM-DD -> DD/MM/AAAA) ---
    const formatarData = (dataString) => {
        if (!dataString) return '';
        // Divide a string '2023-12-31' e inverte
        const [ano, mes, dia] = dataString.split('-');
        return `${dia}/${mes}/${ano}`;
    };

    return (
        <Container maxWidth="md" style={{ marginTop: '2rem' }}>
             <Box 
                sx={{ 
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                    width: '100%', marginBottom: 4, borderBottom: '1px solid #333', paddingBottom: 2 
                }}
            >
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                    Minhas Tarefas
                </Typography>
                <Button variant="contained" color="primary" component={Link} to="/cadastro">
                    + Nova Tarefa
                </Button>
            </Box>
            
            <Grid container spacing={3}>
                {tarefas.map(tarefa => (
                    <Grid item xs={12} sm={6} md={4} key={tarefa.id}>
                        <Card 
                            sx={{ 
                                height: '100%', display: 'flex', flexDirection: 'column',
                                // Muda a cor da borda dependendo do status
                                borderLeft: tarefa.concluida ? '6px solid #4caf50' : '6px solid #ff9800',
                                opacity: tarefa.concluida ? 0.7 : 1 // Deixa meio transparente se concluiu
                            }}
                        >
                            <CardContent style={{ flexGrow: 1 }}>
                                {/* Título Riscado se concluído */}
                                <Typography variant="h6" component="div" gutterBottom sx={{ textDecoration: tarefa.concluida ? 'line-through' : 'none' }}>
                                    {tarefa.titulo}
                                </Typography>
                                
                                <Chip 
                                    label={tarefa.categoria ? tarefa.categoria.nome : 'Geral'}
                                    size="small" variant="outlined" style={{ marginBottom: '10px' }}
                                />

                                <Typography variant="body2" color="text.secondary">
                                    {tarefa.descricao}
                                </Typography>

                                <Box mt={2}>
                                    <Typography variant="caption" display="block" color="text.secondary">
                                        {/* Data Formatada Aqui */}
                                        Prazo: {formatarData(tarefa.dataPrazo)}
                                    </Typography>
                                </Box>
                            </CardContent>
                            
                            <CardActions sx={{ justifyContent: 'space-between', paddingLeft: 2 }}>
                                {/* Checkbox para Concluir */}
                                <FormControlLabel
                                    control={
                                        <Checkbox 
                                            checked={tarefa.concluida} 
                                            onChange={() => handleConcluir(tarefa)}
                                            color="success"
                                        />
                                    }
                                    label={tarefa.concluida ? "Feito" : "Pendente"}
                                />

                                <Button size="small" color="error" onClick={() => handleDelete(tarefa.id)}>
                                    Excluir
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}

export default TarefasPage;