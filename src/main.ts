type User = { id: number; name: string; age: number };

const users: User[] = [
  { id: 1, name: "Ani", age: 20 },
  { id: 2, name: "Binar", age: 16 },
  { id: 3, name: "Citra", age: 25 },
  { id: 4, name: "Dedi", age: 17 },
  { id: 5, name: "Eko", age: 22 },
];

// (a) filter = saring yang dewasa, map = ambil namanya saja
const adultNames = users.filter((u) => u.age >= 18).map((u) => u.name);

// (b) reduce = jumlahkan semua umur, lalu bagi banyaknya data
const averageAge = users.reduce((sum, u) => sum + u.age, 0) / users.length;

// (c) find = ambil data pertama yang cocok
const userThree = users.find((u) => u.id === 3);

console.log(adultNames);
console.log(averageAge);
console.log(userThree);

// Nomor 3
function groupByAge(users: User[]): { adult: User[]; minor: User[] } {
  return {
    adult: users.filter((u) => u.age >= 18),
    minor: users.filter((u) => u.age < 18),
  };
}

console.log(groupByAge(users));