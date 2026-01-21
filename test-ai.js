// Load environment variables first
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const AIService = require('./ai-service');

// Test the AI service
async function testAI() {
  console.log('Testing AI Service...\n');

  const aiService = new AIService();

  // Mock tweet data
  const mockTweet = {
    id: '12345',
    text: 'Bitcoin reaches new all-time high of $100,000 as institutional adoption accelerates',
    author_username: 'CoinDesk',
    created_at: new Date().toISOString(),
    metrics: {
      like_count: 5000,
      retweet_count: 2000
    }
  };

  try {
    console.log('Mock Tweet:');
    console.log(`  From: @${mockTweet.author_username}`);
    console.log(`  Text: ${mockTweet.text}\n`);

    console.log('Generating token metadata with Claude AI...\n');

    const metadata = await aiService.generateTokenMetadata(mockTweet);

    console.log('✅ Successfully generated token metadata:');
    console.log(`  Name: ${metadata.name}`);
    console.log(`  Symbol: ${metadata.symbol}`);
    console.log(`  Description: ${metadata.description}\n`);

    console.log('Generating image prompt...\n');
    const imagePrompt = await aiService.generateImagePrompt(metadata, mockTweet);

    console.log('✅ Generated image prompt:');
    console.log(`  ${imagePrompt}\n`);

    console.log('🎉 AI Service is working correctly!');

  } catch (error) {
    console.error('❌ Error testing AI service:', error.message);

    if (error.message.includes('API key')) {
      console.log('\nPlease make sure ANTHROPIC_API_KEY is set in .env file');
    }
  }
}

testAI();
