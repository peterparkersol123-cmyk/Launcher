// Load environment variables first
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const { Connection, Keypair, PublicKey } = require('@solana/web3.js');
const { PumpFunSDK } = require('@pump-fun/pump-sdk');
const TwitterMonitor = require('./twitter-monitor');
const AIService = require('./ai-service');
const fs = require('fs');
const path = require('path');

class TokenAutoLauncher {
  constructor() {
    this.config = JSON.parse(fs.readFileSync('./config.json', 'utf-8'));
    this.processedTweets = new Set();
    this.loadProcessedTweets();
    this.twitterMonitor = null;
    this.aiService = new AIService();
  }

  async initialize() {
    // Initialize Solana connection
    this.connection = new Connection(
      process.env.SOLANA_RPC_URL || this.config.solana.rpcUrl,
      'confirmed'
    );

    // Load keypair from environment variable or file
    if (process.env.SOLANA_PRIVATE_KEY) {
      // Load from base58 private key in environment variable
      const bs58 = require('bs58');
      const privateKeyBytes = bs58.decode(process.env.SOLANA_PRIVATE_KEY);
      this.wallet = Keypair.fromSecretKey(privateKeyBytes);
      console.log('Loaded wallet from environment variable');
    } else if (this.config.solana.keypairPath && fs.existsSync(this.config.solana.keypairPath)) {
      // Load from keypair file
      const keypairData = JSON.parse(
        fs.readFileSync(this.config.solana.keypairPath, 'utf-8')
      );
      this.wallet = Keypair.fromSecretKey(new Uint8Array(keypairData));
      console.log('Loaded wallet from keypair file');
    } else {
      throw new Error('No wallet configured. Set SOLANA_PRIVATE_KEY env var or provide keypairPath in config.json');
    }

    // Initialize PumpFun SDK
    this.pumpSdk = new PumpFunSDK(this.connection);

    // Initialize Twitter monitor
    this.twitterMonitor = new TwitterMonitor(this.config.xAccounts);
    await this.twitterMonitor.initialize();

    console.log('Bot initialized successfully!');
    console.log(`Wallet: ${this.wallet.publicKey.toString()}`);
    console.log(`Monitoring accounts: ${this.config.xAccounts.join(', ')}`);
  }

  loadProcessedTweets() {
    const filePath = './processed_tweets.json';
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      this.processedTweets = new Set(data);
    }
  }

  saveProcessedTweets() {
    fs.writeFileSync(
      './processed_tweets.json',
      JSON.stringify([...this.processedTweets], null, 2)
    );
  }

  async monitorTwitter() {
    console.log('\n--- Checking for new tweets ---');

    if (!this.twitterMonitor) {
      console.log('Twitter monitor not initialized');
      return [];
    }

    try {
      const tweets = await this.twitterMonitor.getNewTweets();
      console.log(`Found ${tweets.length} new tweet(s)`);
      return tweets;
    } catch (error) {
      console.error('Error monitoring Twitter:', error.message);
      return [];
    }
  }

  async analyzeTweet(tweet) {
    // Analyze if tweet should trigger a token launch
    const text = tweet.text.toLowerCase();

    // Check for keywords if configured
    if (this.config.monitoring.keywords.length > 0) {
      const hasKeyword = this.config.monitoring.keywords.some(keyword =>
        text.includes(keyword.toLowerCase())
      );

      if (!hasKeyword) {
        return { shouldLaunch: false };
      }
    }

    // Use AI to generate token info
    console.log('Generating token metadata with AI...');
    const aiMetadata = await this.aiService.generateTokenMetadata(tweet);

    // Handle image: use tweet image or generate one
    const imagePath = await this.aiService.createTokenImage(tweet, aiMetadata);

    const tokenInfo = {
      name: aiMetadata.name,
      symbol: aiMetadata.symbol,
      description: aiMetadata.description,
      twitter: tweet.author_username,
      telegram: '',
      website: this.extractUrl(tweet.text),
      imagePath: imagePath
    };

    return {
      shouldLaunch: true,
      tokenInfo
    };
  }

  extractUrl(text) {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const matches = text.match(urlRegex);
    return matches ? matches[0] : '';
  }

  async launchToken(tokenInfo) {
    console.log('\n=== LAUNCHING TOKEN ===');
    console.log(`Name: ${tokenInfo.name}`);
    console.log(`Symbol: ${tokenInfo.symbol}`);
    console.log(`Description: ${tokenInfo.description}`);
    console.log(`Image: ${tokenInfo.imagePath || 'None'}`);

    try {
      // Generate a new mint keypair
      const mint = Keypair.generate();

      // Prepare image file if available
      let imageFile = null;
      if (tokenInfo.imagePath && fs.existsSync(tokenInfo.imagePath)) {
        imageFile = fs.readFileSync(tokenInfo.imagePath);
        console.log('Using image:', tokenInfo.imagePath);
      } else {
        console.log('Warning: No image available for token');
      }

      // Prepare token metadata
      const tokenMetadata = {
        name: tokenInfo.name,
        symbol: tokenInfo.symbol,
        description: tokenInfo.description,
        file: imageFile,
        twitter: tokenInfo.twitter || undefined,
        telegram: tokenInfo.telegram || undefined,
        website: tokenInfo.website || undefined
      };

      console.log('Creating token...');

      // Create token using PumpFun SDK
      // Note: You'll need to have SOL for transaction fees and token creation
      const result = await this.pumpSdk.createAndBuy(
        this.wallet,
        mint,
        tokenMetadata,
        BigInt(0), // Initial buy amount (0 for no initial buy)
        BigInt(this.config.pump.priorityFee * 1_000_000_000), // Priority fee in lamports
        'confirmed'
      );

      console.log('Token launched successfully!');
      console.log(`Mint: ${mint.publicKey.toString()}`);
      console.log(`Transaction: ${result.signature}`);

      // Log the launch
      this.logLaunch({
        timestamp: new Date().toISOString(),
        mint: mint.publicKey.toString(),
        signature: result.signature,
        tokenInfo,
        success: true
      });

      return {
        success: true,
        mint: mint.publicKey.toString(),
        signature: result.signature
      };

    } catch (error) {
      console.error('Error launching token:', error);

      this.logLaunch({
        timestamp: new Date().toISOString(),
        tokenInfo,
        success: false,
        error: error.message
      });

      return {
        success: false,
        error: error.message
      };
    }
  }

  logLaunch(data) {
    const logFile = './launches.json';
    let logs = [];

    if (fs.existsSync(logFile)) {
      logs = JSON.parse(fs.readFileSync(logFile, 'utf-8'));
    }

    logs.push(data);
    fs.writeFileSync(logFile, JSON.stringify(logs, null, 2));
  }

  async run() {
    console.log('\n🚀 Token Auto Launcher Bot Started 🚀\n');

    while (true) {
      try {
        // Monitor Twitter for new tweets
        const tweets = await this.monitorTwitter();

        for (const tweet of tweets) {
          // Skip if already processed
          if (this.processedTweets.has(tweet.id)) {
            continue;
          }

          console.log(`\nNew tweet from @${tweet.author_username}:`);
          console.log(tweet.text.substring(0, 100) + '...');

          // Analyze tweet
          const analysis = await this.analyzeTweet(tweet);

          if (analysis.shouldLaunch) {
            console.log('✅ Tweet triggers token launch!');

            // Launch token
            await this.launchToken(analysis.tokenInfo);
          } else {
            console.log('⏭️  Tweet does not meet launch criteria');
          }

          // Mark as processed
          this.processedTweets.add(tweet.id);
          this.saveProcessedTweets();
        }

      } catch (error) {
        console.error('Error in main loop:', error);
      }

      // Wait before next check
      await new Promise(resolve =>
        setTimeout(resolve, this.config.monitoring.pollIntervalSeconds * 1000)
      );
    }
  }
}

// Main execution
async function main() {
  const bot = new TokenAutoLauncher();
  await bot.initialize();
  await bot.run();
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\nShutting down gracefully...');
  process.exit(0);
});

// Run the bot
if (require.main === module) {
  main().catch(console.error);
}

module.exports = TokenAutoLauncher;
