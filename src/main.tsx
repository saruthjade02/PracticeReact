import { createRoot } from "react-dom/client";
import { Summary } from "./Summary";
import type { Transaction } from "./Summary";
import type { SubmitEvent } from "react";
import { useEffect, useState } from "react";


function App() {

  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState<Transaction[]>([]);


  async function handleAdd(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name"));
    const amount = Number(formData.get("ListMoney"));
    const type = formData.get("type");
    const date = String(formData.get("date"));

    if (!name || !date || amount <= 0) {
      return;
    }

    if (type !== "income" && type !== "expense") {
      return;
    }

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      name: name,
      amount: amount,
      type: type,
      date: date
    };

    const res = await fetch("/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTransaction)
    })

    if (!res.ok) {
      console.error("บันทึกไม่สำเร็จ");
      return;
    }
    
    setTransactions((previous) => [...previous, newTransaction]);
    form.reset();
  }


  function handleDelete(id: string) {
    setTransactions((previous) =>
      previous.filter((transaction) => transaction.id !== id)
    );
  }


  useEffect(() => {
    fetch("/transactions", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      }
    })
      .then((res) => res.json())
      .then((data) => setTransactions(data));
  }, []);

  return (
    <div id="app">
      <header id="header">
        <h1 id="title">บันทึกรายรับ–รายจ่าย</h1>
        <p>ติดตามการเงินของคุณได้ในที่เดียว</p>
        <Summary transactions={transactions} />
      </header>

      <main id="main">

        <section id="add-transaction">
          <h2>เพิ่มรายการ</h2>

          <form id="list" onSubmit={handleAdd}>
            <label>
              ชื่อรายการ
              <input id="transaction-name" type="text" name="name" />
            </label>
            <label>
              จำนวนเงิน
              <input id="transaction-amount" type="text" name="ListMoney" />
            </label>
            <label>
              ประเภท
              <select id="transaction-type" name="type">
                <option value="expense">รายจ่าย</option>
                <option value="income">รายรับ</option>
              </select>
            </label>
            <label>
              วันที่
              <input id="transaction-date" type="date" name="date" />
            </label>
            <button id="save-transaction" type="submit">บันทึกรายการ</button>
          </form>
        </section>

        <section>
          <h2>รายการทั้งหมด</h2>

          {transactions.length === 0 && <p>ยังไม่มีรายการ</p>}

          {
            transactions.map((transaction) => (
              <div key={transaction.id} className="transaction-item">
                <p>ชื่อรายการ: {transaction.name}</p>
                <p>จำนวนเงิน: {transaction.amount} บาท</p>
                <p>ประเภท: {transaction.type === "income" ? "รายรับ" : "รายจ่าย"}</p>
                <p>วันที่: {transaction.date}</p>

                <button onClick={() => handleDelete(transaction.id)}>ลบรายการ</button>
              </div>
            ))
          }
        </section>
      </main>
    </div>
  );
}
export { App };


const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(<App />);
}

