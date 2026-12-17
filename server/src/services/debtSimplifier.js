// function computeNetBalances(debts) {
//   const balances = new Map();
//
//   for (const { from, to, amount } of debts) {
//     if (!Number.isInteger(amount)) {
//       throw new Error(`amount must be an integer (cents). Got: ${amount}`);
//     }
//     if (amount < 0) {
//       throw new Error(`amount must be non-negative. Got: ${amount}`);
//     }
//     if (from === to) {
//       throw new Error(`from and to connot be the same person: ${from}`);
//     }
//
//     balances.set(from, (balances.get(from) || 0) - amount);
//     balances.set(to, (balances.get(to) || 0) + amount);
//   }
//
//   return balances;
// }
//
// function simplifyDebtsGreedy(debts) {
//   const balances = computeNetBalances(debts);
//
//   const creditors = [];
//   const debtors = [];
//
//   for (const [person, balance] of balances.entries()) {
//     if (balance > 0) creditors.push({ person, amount: balance });
//     else if (balance < 0) debtors.push({ person, amount: -balance });
//   }
//   creditors.sort((a, b) => b.amount - a.amount);
//   debtors.sort((a, b) => b.amount - a.amount);
//
//   const settlements = [];
//   let i = 0;
//   let j = 0;
//
//   while (i < debtors.length && j < creditors.length) {
//     const debtor = debtors[i];
//     const creditor = creditors[j];
//
//     const settledAmount = Math.min(debtor.amount, creditor.amount);
//
//     if (settledAmount > 0) {
//       settlements.push({
//         from: debtor.person,
//         to: creditor.person,
//         amount: settledAmount,
//       });
//     }
//
//     debtor.amount -= settledAmount;
//     creditor.amount -= settledAmount;
//
//     if (debtor.amount === 0) i++;
//     if (creditor.amount === 0) j++;
//   }
//
//   return settlements;
// }
//
// function simplifyDebtsExact(debts) {
//   const balances = computeNetBalances(debts);
//   const people = [...balances.entries()]
//     .filter(([, bal]) => bal !== 0)
//     .map(([person, amount]) => ({ person, amount }));
//
//   if (people.length === 0) return [];
//
//   let best = null;
//   function dfs(current, settlements) {
//     let idx = current.findIndex((p) => p.amount !== 0);
//     if (idx === -1) {
//       if (best === null || settlements.length < best.length) {
//         best = settlements.slice();
//       }
//       return;
//     }
//
//     if (best !== null && settlements.length >= best.length) return;
//     const person = current[idx];
//
//     for (let k = 0; k < current.length; k++) {
//       if (k === idx) continue;
//       const other = current[k];
//       if (
//         other.amount === 0 ||
//         Math.sign(other.amount) === Math.sign(person.amount)
//       )
//         continue;
//
//       const settledAmount = Math.min(
//         Math.abs(person.amount),
//         Math.abs(other.amount),
//       );
//
//       const next = current.map((p) => ({ ...p }));
//       next[idx].amount += person.amount < 0 ? settledAmount : -settledAmount;
//       next[k].amount += other.amount < 0 ? settledAmount : -settledAmount;
//
//       const from = person.amount < 0 ? person.person : other.person;
//       const to = person.amount < 0 ? other.person : person.person;
//
//       settlements.push({ from, to, amount: settledAmount });
//       dfs(next, settlements);
//       settlements.pop();
//     }
//   }
//
//   dfs(people, []);
//   return best || [];
// }
//
// module.exports = {
//   computeNetBalances,
//   simplifyDebtsGreedy,
//   simplifyDebtsExact,
// };

function computeNetBalances(debts) {
  const balances = new Map();

  for (const { from, to, amount } of debts) {
    if (!Number.isInteger(amount)) {
      throw new Error(`amount must be an integer (cents). Got: ${amount}`);
    }
    if (amount < 0) {
      throw new Error(`amount must be non-negative. Got: ${amount}`);
    }
    if (from === to) {
      throw new Error(`from and to cannot be the same person: ${from}`);
    }

    balances.set(from, (balances.get(from) || 0) - amount);
    balances.set(to, (balances.get(to) || 0) + amount);
  }

  return balances;
}

function simplifyDebtsGreedy(debts) {
  const balances = computeNetBalances(debts);

  const creditors = [];
  const debtors = [];

  for (const [person, balance] of balances.entries()) {
    if (balance > 0) creditors.push({ person, amount: balance });
    else if (balance < 0) debtors.push({ person, amount: -balance });
  }

  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  const settlements = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];

    const settledAmount = Math.min(debtor.amount, creditor.amount);

    if (settledAmount > 0) {
      settlements.push({
        from: debtor.person,
        to: creditor.person,
        amount: settledAmount,
      });
    }

    debtor.amount -= settledAmount;
    creditor.amount -= settledAmount;

    if (debtor.amount === 0) i++;
    if (creditor.amount === 0) j++;
  }

  return settlements;
}

function simplifyDebtsExact(debts) {
  const balances = computeNetBalances(debts);
  const people = [...balances.entries()]
    .filter(([, bal]) => bal !== 0)
    .map(([person, amount]) => ({ person, amount }));

  if (people.length === 0) return [];

  let best = null;

  function dfs(current, settlements) {
    let idx = current.findIndex((p) => p.amount !== 0);
    if (idx === -1) {
      if (best === null || settlements.length < best.length) {
        best = settlements.slice();
      }
      return;
    }

    if (best !== null && settlements.length >= best.length) return;

    const person = current[idx];

    for (let k = 0; k < current.length; k++) {
      if (k === idx) continue;
      const other = current[k];
      if (
        other.amount === 0 ||
        Math.sign(other.amount) === Math.sign(person.amount)
      )
        continue;

      const settleAmount = Math.min(
        Math.abs(person.amount),
        Math.abs(other.amount),
      );

      const next = current.map((p) => ({ ...p }));
      next[idx].amount += person.amount < 0 ? settleAmount : -settleAmount;
      next[k].amount += other.amount < 0 ? settleAmount : -settleAmount;

      const from = person.amount < 0 ? person.person : other.person;
      const to = person.amount < 0 ? other.person : person.person;

      settlements.push({ from, to, amount: settleAmount });
      dfs(next, settlements);
      settlements.pop();
    }
  }

  dfs(people, []);
  return best || [];
}

module.exports = {
  computeNetBalances,
  simplifyDebtsGreedy,
  simplifyDebtsExact,
};
