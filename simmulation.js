import axios from 'axios';

const BASE_URL = 'http://localhost:8080'; // your Go API

async function createProduct(i) {
  try {
    await axios.post(`${BASE_URL}/products/create`, {
      name: `Load Test Product ${i}`,
      price: Math.random() * 200 + 10,
      quantity: Math.floor(Math.random() * 50) + 1,
    });
  } catch (err) {
    console.error(`Failed ${i}`);
  }
}

async function runTest() {
  console.log("Starting 1000 concurrent product creations...");

  const promises = [];
  for (let i = 1; i <= 1000; i++) {
    promises.push(createProduct(i));
  }

  await Promise.all(promises);
  console.log("All 1000 requests finished!");
}

runTest();
