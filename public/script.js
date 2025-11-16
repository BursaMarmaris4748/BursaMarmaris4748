document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('transaction-form');
    const transactionList = document.getElementById('transaction-list');

    const fetchTransactions = async () => {
        const response = await fetch('/api/transactions');
        const result = await response.json();
        transactionList.innerHTML = '';
        result.data.forEach(transaction => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${transaction.type}</td>
                <td>${transaction.description}</td>
                <td>${transaction.amount}</td>
                <td>${transaction.date}</td>
            `;
            transactionList.appendChild(row);
        });
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const type = document.getElementById('type').value;
        const description = document.getElementById('description').value;
        const amount = document.getElementById('amount').value;
        const date = document.getElementById('date').value;

        const response = await fetch('/api/transactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ type, description, amount, date })
        });

        if (response.ok) {
            form.reset();
            fetchTransactions();
        }
    });

    fetchTransactions();
});
