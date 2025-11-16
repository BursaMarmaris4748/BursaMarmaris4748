document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('transaction-form');
    const transactionList = document.getElementById('transaction-list');
    const totalIncomeEl = document.getElementById('total-income');
    const totalExpenseEl = document.getElementById('total-expense');
    const netBalanceEl = document.getElementById('net-balance');

    const fetchTransactions = async () => {
        try {
            const response = await fetch('/api/transactions');
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const result = await response.json();

            renderTransactions(result.data);
            updateSummary(result.data);

        } catch (error) {
            console.error('Failed to fetch transactions:', error);
            alert('İşlemler yüklenirken bir hata oluştu.');
        }
    };

    const renderTransactions = (transactions) => {
        transactionList.innerHTML = '';
        transactions.forEach(transaction => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${transaction.type === 'gelir' ? 'Gelir' : 'Gider'}</td>
                <td>${transaction.description}</td>
                <td>${transaction.amount.toFixed(2)} ₺</td>
                <td>${new Date(transaction.date).toLocaleDateString()}</td>
            `;
            transactionList.appendChild(row);
        });
    };

    const updateSummary = (transactions) => {
        const totalIncome = transactions
            .filter(t => t.type === 'gelir')
            .reduce((sum, t) => sum + t.amount, 0);

        const totalExpense = transactions
            .filter(t => t.type === 'gider')
            .reduce((sum, t) => sum + t.amount, 0);

        const netBalance = totalIncome - totalExpense;

        totalIncomeEl.textContent = `${totalIncome.toFixed(2)} ₺`;
        totalExpenseEl.textContent = `${totalExpense.toFixed(2)} ₺`;
        netBalanceEl.textContent = `${netBalance.toFixed(2)} ₺`;
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const type = document.getElementById('type').value;
        const description = document.getElementById('description').value;
        const amount = document.getElementById('amount').value;
        const date = document.getElementById('date').value;

        if (!description || !amount || !date) {
            alert('Lütfen tüm alanları doldurun.');
            return;
        }

        try {
            const response = await fetch('/api/transactions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ type, description, amount: parseFloat(amount), date })
            });

            if (response.ok) {
                form.reset();
                fetchTransactions();
            } else {
                const errorData = await response.json();
                alert(`Hata: ${errorData.error}`);
            }
        } catch (error) {
            console.error('Failed to add transaction:', error);
            alert('İşlem eklenirken bir hata oluştu.');
        }
    });

    fetchTransactions();
});
