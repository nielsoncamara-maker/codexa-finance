import express from 'express';
import Category from '../models/Category.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Todas as rotas requerem autenticação
router.use(auth);

// Listar categorias do usuário
router.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    const query = { user: req.userId };
    
    if (type) query.type = type;

    const categories = await Category.find(query).sort({ name: 1 });

    res.json({ categories });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Criar categoria
router.post('/', async (req, res) => {
  try {
    const categoryData = {
      ...req.body,
      user: req.userId
    };

    const category = new Category(categoryData);
    await category.save();

    res.status(201).json({
      message: 'Categoria criada com sucesso!',
      category
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Atualizar categoria
router.patch('/:id', async (req, res) => {
  try {
    const category = await Category.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!category) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }

    Object.assign(category, req.body);
    await category.save();

    res.json({
      message: 'Categoria atualizada com sucesso!',
      category
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deletar categoria
router.delete('/:id', async (req, res) => {
  try {
    const category = await Category.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!category) {
      return res.status(404).json({ error: 'Categoria não encontrada' });
    }

    res.json({ message: 'Categoria deletada com sucesso!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
