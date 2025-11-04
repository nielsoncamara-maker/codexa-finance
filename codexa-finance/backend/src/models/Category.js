import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Nome da categoria é obrigatório'],
    trim: true
  },
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: true
  },
  icon: {
    type: String,
    default: '📁'
  },
  color: {
    type: String,
    default: '#5B9FFF'
  },
  budget: {
    type: Number,
    default: 0,
    min: 0
  }
}, {
  timestamps: true
});

// Categorias padrão
export const defaultCategories = {
  expense: [
    { name: 'Alimentação', icon: '🍽️', color: '#FF6B6B' },
    { name: 'Transporte', icon: '🚗', color: '#4ECDC4' },
    { name: 'Moradia', icon: '🏠', color: '#45B7D1' },
    { name: 'Lazer', icon: '🎮', color: '#FFA07A' },
    { name: 'Saúde', icon: '⚕️', color: '#98D8C8' },
    { name: 'Educação', icon: '📚', color: '#A78BFA' },
    { name: 'Compras', icon: '🛍️', color: '#F7DC6F' },
    { name: 'Contas', icon: '💳', color: '#EC7063' },
    { name: 'Outros', icon: '📦', color: '#95A5A6' }
  ],
  income: [
    { name: 'Salário', icon: '💰', color: '#2ECC71' },
    { name: 'Freelance', icon: '💼', color: '#3498DB' },
    { name: 'Investimentos', icon: '📈', color: '#9B59B6' },
    { name: 'Outros', icon: '💵', color: '#1ABC9C' }
  ]
};

const Category = mongoose.model('Category', categorySchema);

export default Category;
