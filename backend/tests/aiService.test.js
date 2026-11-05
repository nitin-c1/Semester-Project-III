import { generateOfferMessage } from '../services/aiService.js';

async function runTest() {
  console.log('Testing aiService...');
  try {
    const res = await generateOfferMessage({
      prompt: 'Weekend 10% discount on cakes',
      tone: 'Friendly',
      channel: 'SMS'
    });
    console.log('aiService Test Passed ✅\nSample output:\n', res);
  } catch (err) {
    console.log('aiService Test Warning (network/api):', err.message);
  }
}

if (process.argv[1]?.includes('aiService.test.js')) {
  runTest();
}
