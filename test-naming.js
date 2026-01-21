// Load environment variables first
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const AIService = require('./ai-service');

// Test the new naming approach
async function testNaming() {
  console.log('Testing New Token Naming Approach\n');

  const aiService = new AIService();

  // Test cases
  const testTweets = [
    {
      id: '1',
      text: 'Bitcoin reaches new all-time high of $100,000 as institutional adoption accelerates',
      author_username: 'CoinDesk',
      created_at: new Date().toISOString(),
      metrics: { like_count: 5000 }
    },
    {
      id: '2',
      text: 'Ethereum jumps 25% in 24 hours following major network upgrade',
      author_username: 'Cointelegraph',
      created_at: new Date().toISOString(),
      metrics: { like_count: 3000 }
    },
    {
      id: '3',
      text: 'Breaking: 10 million new crypto users join platforms this week',
      author_username: 'TheBlock__',
      created_at: new Date().toISOString(),
      metrics: { like_count: 2000 }
    }
  ];

  for (const tweet of testTweets) {
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Tweet: "${tweet.text.substring(0, 80)}..."`);
    console.log(`From: @${tweet.author_username}\n`);

    try {
      const metadata = await aiService.generateTokenMetadata(tweet);

      console.log('✅ Generated Token:');
      console.log(`   Name: "${metadata.name}"`);
      console.log(`   Symbol: ${metadata.symbol}`);
      console.log(`   Description: ${metadata.description}\n`);

      // Check if name contains numbers/figures as expected
      if (/[\d$%]/.test(metadata.name)) {
        console.log('   ✓ Name contains literal number/figure\n');
      } else {
        console.log('   ⚠️  Name might not be literal enough\n');
      }

    } catch (error) {
      console.error('❌ Error:', error.message);
      console.log('');
    }

    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Testing complete!');
}

testNaming();
