// Demo TypeScript file to show how to run individual TS files

interface User {
  name: string;
  age: number;
  email: string;
}

function createUser(name: string, age: number, email: string): User {
  return { name, age, email };
}

function greetUser(user: User): void {
  console.log(`\n👋 Hello, ${user.name}!`);
  console.log(`📧 Email: ${user.email}`);
  console.log(`🎂 Age: ${user.age}`);
}

// Main execution
console.log("=== Running TypeScript Demo ===");

const user = createUser("Alice Smith", 28, "alice@example.com");
greetUser(user);

// Demonstrate async functionality
async function fetchMessage(): Promise<string> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("\n✨ This TypeScript file was run directly without manual compilation!");
    }, 500);
  });
}

// Run async code
fetchMessage().then(message => {
  console.log(message);
  console.log("\n🚀 Run with: npx tsx src/demo.ts");
});


