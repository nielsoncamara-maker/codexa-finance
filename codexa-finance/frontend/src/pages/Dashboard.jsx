import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ArrowUpCircle,
  ArrowDownCircle,
  Plus
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  BarChart,
  Bar,
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from 'recharts';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [monthlyHistory, setMonthlyHistory] = useState([]);
  const [expensesByCategory, setExpensesByCategory] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [summaryRes, historyRes, categoriesRes, transactionsRes] = await Promise.all([
        api.get('/dashboard/summary'),
        api.get('/dashboard/monthly-history'),
        api.get('/dashboard/expenses-by-category'),
        api.get('/dashboard/recent-transactions?limit=5')
      ]);

      setSummary(summaryRes.data.summary);
      setMonthlyHistory(historyRes.data.monthlyHistory);
      setExpensesByCategory(categoriesRes.data.expensesByCategory);
      setRecentTransactions(transactionsRes.data.transactions);
    } catch (error) {
      console.error('Erro ao carregar dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-codexa-blue"></div>
        </div>
      </Layout>
    );
  }

  const COLORS = ['#5B9FFF', '#A78BFA', '#FF6B6B', '#4ECDC4', '#FFA07A', '#98D8C8', '#F7DC6F'];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Visão geral das suas finanças</p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Nova Transação</span>
          </button>
        </div>

        {/* Cards de resumo */}
        <div className="grid md:grid-cols-3 gap-6">
          <StatCard
            title="Receitas"
            value={summary?.income || 0}
            icon={<ArrowUpCircle className="w-6 h-6" />}
            color="green"
            trend="+12%"
          />
          <StatCard
            title="Despesas"
            value={summary?.expense || 0}
            icon={<ArrowDownCircle className="w-6 h-6" />}
            color="red"
            trend="-8%"
          />
          <StatCard
            title="Saldo"
            value={summary?.balance || 0}
            icon={<Wallet className="w-6 h-6" />}
            color="blue"
          />
        </div>

        {/* Gráficos */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Histórico mensal */}
          <div className="card">
            <h3 className="text-lg font-bold mb-4">Histórico Mensal</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyHistory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="monthName" />
                <YAxis />
                <Tooltip
                  formatter={(value) => `R$ ${value.toFixed(2)}`}
                  labelFormatter={(label) => `Mês: ${label}`}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#10B981" 
                  name="Receitas"
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="expense" 
                  stroke="#EF4444" 
                  name="Despesas"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Despesas por categoria */}
          <div className="card">
            <h3 className="text-lg font-bold mb-4">Despesas por Categoria</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expensesByCategory}
                  dataKey="total"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={(entry) => `${entry.category} (${entry.percentage}%)`}
                >
                  {expensesByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `R$ ${value.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Transações recentes */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Transações Recentes</h3>
            <a href="/transactions" className="text-codexa-blue hover:text-codexa-purple font-semibold">
              Ver todas
            </a>
          </div>
          
          <div className="space-y-3">
            {recentTransactions.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                Nenhuma transação encontrada
              </p>
            ) : (
              recentTransactions.map((transaction) => (
                <div
                  key={transaction._id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {transaction.type === 'income' ? (
                        <TrendingUp className="w-5 h-5 text-green-600" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.description}</p>
                      <p className="text-sm text-gray-500">
                        {transaction.category} • {format(new Date(transaction.date), 'dd/MM/yyyy', { locale: ptBR })}
                      </p>
                    </div>
                  </div>
                  <span className={`font-bold ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'} R$ {transaction.amount.toFixed(2)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

const StatCard = ({ title, value, icon, color, trend }) => {
  const colors = {
    green: 'bg-green-100 text-green-600',
    red: 'bg-red-100 text-red-600',
    blue: 'bg-blue-100 text-blue-600'
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <span className="text-gray-600 font-medium">{title}</span>
        <div className={`w-12 h-12 rounded-full ${colors[color]} flex items-center justify-center`}>
          {icon}
        </div>
      </div>
      <div>
        <p className="text-3xl font-bold text-gray-900">
          R$ {value.toFixed(2)}
        </p>
        {trend && (
          <p className={`text-sm mt-1 ${
            trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
          }`}>
            {trend} vs mês anterior
          </p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
