import { processPromptWorkflow } from './app/actions';

async function testServerAction() {
  try {
    console.log('Testing server action...');
    const result = await processPromptWorkflow('Test marketing content', 'marketing');
    console.log('Success:', result);
  } catch (error) {
    console.error('Error:', error);
  }
}

testServerAction();