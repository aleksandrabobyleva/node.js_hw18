//  1 Объединение и пересечение типов

type Admin = {
  name: string;
  permissions: string[];
};

type User = {
  name: string;
  email: string;
};

type AdminUser = Admin & User;

const adminUser: AdminUser = {
  name: "John",
  permissions: ["read", "write"],
  email: "test@mail.com",
};

// 2 Вложенные объекты и опциональные поля

type Car = {
  make: string;
  model: string;
  engine: {
    type: string;
    horsepower: number;
  };
  year?: number;
};

const car: Car = {
  make: "BMW",
  model: "X5",
  engine: {
    type: "V8",
    horsepower: 400,
  },
  year: 2021,
};

function getCarInfo(car: Car): void {
  console.log(
    `Car info: ${car.make} ${car.model} ${car.engine.type} ${
      car.engine.horsepower
    } ${car.year ? car.year : ""}`
  );
}

getCarInfo(car);

// 3 Интерфейс для функции с объектом

interface Product {
  name: string;
  price: number;
}

interface CalculateDiscount {
  (product: Product, discount: number): number;
}

const calculateDiscount: CalculateDiscount = (product, discount) => {
  return product.price - product.price * (discount / 100);
};

const product: Product = {
  name: "Laptop",
  price: 1000,
};

const newPrice = calculateDiscount(product, 15);

console.log(`New price: $${newPrice}`);

// 4 Массив объектов и функции

interface Employee {
  name: string;
  salary: number;
}

const employees: Employee[] = [
  { name: "John", salary: 1000 },
  { name: "Jane", salary: 1500 },
  { name: "Mike", salary: 2000 },
];

function getSalaries(employees: Employee[]): number[] {
  return employees.map((employee) => employee.salary);
}

console.log(getSalaries(employees));

// 5 Наследование интерфейсов и работа с объектами

interface Person {
  firstName: string;
  lastName: string;
}

interface Student extends Person {
  grade: number;
}

const student: Student = {
  firstName: "John",
  lastName: "Doe",
  grade: 5,
};

function getStudentInfo(student: Student): void {
  console.log(
    `Student: ${student.firstName} ${student.lastName}, grade: ${student.grade}`
  );
}

getStudentInfo(student);

// 6 Интерфейс для функции с несколькими параметрами

interface ConcatStrings {
  (str1: string, str2: string): string;
}

const concatStrings: ConcatStrings = (str1, str2) => str1 + str2;

console.log(concatStrings("Hello", "World"));
