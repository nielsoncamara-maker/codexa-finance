import express from 'express';
import Transaction from '../models/Transaction.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Todas as rotas requerem autenticação
router.use(auth);

// Resumo geral (receitas, despesas, saldo)
router.get('/summary', async (req, res) => {
  try {
    const { month, year } = req.query;
    const now = new Date();
    const startDate = new Date(year || now.getFullYear(), month ? month - 1 : 0, 1);
    const endDate = month 
      ? new Date(year || now.getFullYear(), month, 0, 23, 59, 59)
      : new Date(year || now.getFullYear(), 11, 31, 23, 59, 59);

    const transactions = await Transaction.find({
      user: req.userId,
      date: { $gte: startDate, $lte: endDate }
    });

    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expense;

    res.json({
      summary: {
        income,
        expense,
        balance,
        transactionsCount: transactions.length
      },
      period: {
        startDate,
        endDate,
        month: month || null,
        year: year || now.getFullYear()
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gastos por categoria
router.get('/expenses-by-category', async (req, res) => {
  try {
    const { month, year } = req.query;
    const now = new Date();
    const startDate = new Date(year || now.getFullYear(), month ? month - 1 : now.getMonth(), 1);
    const endDate = new Date(year || now.getFullYear(), month ? month : now.getMonth() + 1, 0, 23, 59, 59);

    const expensesByCategory = await Transaction.aggregate([
      {
        $match: {
          user: req.userId,
          type: 'expense',
          date: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { total: -1 }
      }
    ]);

    const totalExpense = expensesByCategory.reduce((sum, cat) => sum + cat.total, 0);

    const categoriesWithPercentage = expensesByCategory.map(cat => ({
      category: cat._id,
      total: cat.total,
      count: cat.count,
      percentage: totalExpense > 0 ? ((cat.total / totalExpense) * 100).toFixed(2) : 0
    }));

    res.json({
      expensesByCategory: categoriesWithPercentage,
      totalExpense
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Histórico mensal (últimos 12 meses)
router.get('/monthly-history', async (req, res) => {
  try {
    const now = new Date();
    const monthsAgo = new Date(now.getFullYear(), now.getMonth() - 11, 1);

    const monthlyData = await Transaction.aggregate([
      {
        $match: {
          user: req.userId,
          date: { $gte: monthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
            type: '$type'
          },
          total: { $sum: '$amount' }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    // Organizar dados por mês
    const months = [];
    for (let i = 11; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;

      const income = monthlyData.find(
        d => d._id.year === year && d._id.month === month && d._id.type === 'income'
      )?.total || 0;

      const expense = monthlyData.find(
        d => d._id.year === year && d._id.month === month && d._id.type === 'expense'
      )?.total || 0;

      months.push({
        year,
        month,
        monthName: date.toLocaleString('pt-BR', { month: 'short' }),
        income,
        expense,
        balance: income - expense
      });
    }

    res.json({ monthlyHistory: months });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Transações recentes
router.get('/recent-transactions', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    const transactions = await Transaction.find({ user: req.userId })
      .sort({ date: -1 })
      .limit(limit);

    res.json({ transactions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
