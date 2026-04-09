// Sample TypeScript file demonstrating TypeScript features

// Interface definition
interface Person {
  name: string;
  age: number;
  email?: string; // Optional property
}

// Function with type annotations
function greetPerson(person: Person): string {
  return `Hello, ${person.name}! You are ${person.age} years old.`;
}

// Class with TypeScript features
class Calculator {
  private result: number = 0;

  add(a: number, b: number): number {
    this.result = a + b;
    return this.result;
  }

  multiply(a: number, b: number): number {
    this.result = a * b;
    return this.result;
  }

  getResult(): number {
    return this.result;
  }
}

// Using async/await with type annotations
async function fetchData(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data fetched successfully!");
    }, 1000);
  });
}

// Main function
async function main() {
  // Using the interface
  const person: Person = {
    name: "John Doe",
    age: 30,
    email: "john@example.com"
  };

  console.log(greetPerson(person));

  // Using the class
  const calc = new Calculator();
  console.log(`5 + 3 = ${calc.add(5, 3)}`);
  console.log(`4 * 7 = ${calc.multiply(4, 7)}`);

  // Using async/await
  const data = await fetchData();
  console.log(data);

  // Using array methods with type inference
  const numbers: number[] = [1, 2, 3, 4, 5];
  const doubled = numbers.map(n => n * 2);
  console.log(`Doubled numbers: ${doubled.join(", ")}`);
}

// Run the main function
main().catch(console.error);
