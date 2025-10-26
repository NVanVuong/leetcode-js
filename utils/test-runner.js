export function runTests(fn, tests) {
  console.log("🚀 Running tests...\n");

  tests.forEach((t, i) => {
    const { input, expected } = t;
    const result = fn(...input);
    const pass = result === expected;
    console.log(`${pass ? "✅" : "❌"} Case ${i + 1}:`, input, "→", result, `(expect ${expected})`);
  });
}

