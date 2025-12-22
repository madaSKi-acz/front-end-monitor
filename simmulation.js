import axios from "axios";

const BASE_URL = "http://localhost:8080";
const TOTAL_REQUESTS = 200000;
const CONCURRENT_USERS = 10;

async function createProduct(i) {
  try {
    await axios.post(`${BASE_URL}/products/create`, {
      name: `Load Test Product ${i}`,
      price: Math.random() * 200 + 10,
      quantity: Math.floor(Math.random() * 50) + 1,
    });
  } catch (err) {
    console.error(`Failed request ${i}`);
  }
}

async function runTest() {
  console.log(
    `Starting load test: ${TOTAL_REQUESTS} requests with ${CONCURRENT_USERS} concurrent users`
  );

  for (let i = 1; i <= TOTAL_REQUESTS; i += CONCURRENT_USERS) {
    const batch = [];

    for (let j = 0; j < CONCURRENT_USERS && i + j <= TOTAL_REQUESTS; j++) {
      batch.push(createProduct(i + j));
    }

    await Promise.all(batch);

    if (i % 100 === 1) {
      console.log(`Progress: ${Math.min(i + CONCURRENT_USERS - 1, TOTAL_REQUESTS)} / ${TOTAL_REQUESTS}`);
    }
  }

  console.log("Load test completed!");
}

runTest();
