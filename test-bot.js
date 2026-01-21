// Test bot without launching tokens
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const { Connection, Keypair } = require('@solana/web3.js');
const { PumpSdk } = require('@pump-fun/pump-sdk');
const TwitterMonitor = require('./twitter-monitor');
const AIService = require('./ai-service');
const fs = require('fs');
const bs58 = require('bs58');

async function testBot() {
  console.log('🧪 Testing Bot (Dry Run - No Token Launches)\n');

  try {
    // Test 1: Load wallet
    console.log('1️⃣ Loading wallet...');
    const privateKeyBytes = bs58.decode(process.env.SOLANA_PRIVATE_KEY);
    const wallet = Keypair.fromSecretKey(privateKeyBytes);
    console.log(`   ✅ Wallet: ${wallet.publicKey.toString()}\n`);

    // Test 2: Initialize Solana connection
    console.log('2️⃣ Connecting to Solana...');
    const connection = new Connection(
      process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com',
      'confirmed'
    );
    const balance = await connection.getBalance(wallet.publicKey);
    console.log(`   ✅ Connected! Balance: ${balance / 1_000_000_000} SOL\n`);

    // Test 3: Initialize Pump SDK
    console.log('3️⃣ Initializing Pump SDK...');
    const pumpSdk = new PumpSdk(connection);
    console.log('   ✅ Pump SDK ready\n');

    // Test 4: Initialize AI Service
    console.log('4️⃣ Initializing AI Service...');
    const aiService = new AIService();
    console.log('   ✅ AI Service ready\n');

    // Test 5: Initialize Twitter Monitor
    console.log('5️⃣ Initializing Twitter Monitor...');
    const config = JSON.parse(fs.readFileSync('./config.json', 'utf-8'));
    const twitterMonitor = new TwitterMonitor(config.xAccounts);
    await twitterMonitor.initialize();
    console.log(`   ✅ Monitoring ${config.xAccounts.length} accounts\n`);

    // Test 6: Check for tweets (one cycle)
    console.log('6️⃣ Checking for new tweets...');
    const tweets = await twitterMonitor.getNewTweets();
    console.log(`   ✅ Found ${tweets.length} new tweet(s)\n`);

    if (tweets.length > 0) {
      const tweet = tweets[0];
      console.log('7️⃣ Testing AI token generation...');
      console.log(`   Tweet: "${tweet.text.substring(0, 80)}..."`);
      console.log(`   From: @${tweet.author_username}\n`);

      const metadata = await aiService.generateTokenMetadata(tweet);
      console.log('   ✅ AI Generated:');
      console.log(`      Name: "${metadata.name}"`);
      console.log(`      Symbol: ${metadata.symbol}`);
      console.log(`      Description: ${metadata.description}\n`);

      console.log('   ℹ️  Would launch token here (skipped in test mode)\n');
    }

    console.log('✅ All tests passed!');
    console.log('\n📊 Summary:');
    console.log('   - Wallet loaded successfully');
    console.log('   - Solana connection working');
    console.log('   - Pump SDK initialized');
    console.log('   - AI service working');
    console.log('   - Twitter monitor working');
    console.log(`   - Monitoring ${config.xAccounts.length} accounts`);
    console.log('\n🚀 Bot is ready to deploy!');

  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    console.error('\nFull error:', error);
    process.exit(1);
  }
}

testBot();
