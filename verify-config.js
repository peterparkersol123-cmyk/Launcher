// Load environment variables
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const { Keypair, Connection } = require('@solana/web3.js');
const bs58 = require('bs58');

console.log('🔍 Verifying Bot Configuration\n');

// Check X API credentials
console.log('📱 X (Twitter) API:');
console.log('  API Key:', process.env.X_API_KEY ? '✅ Found' : '❌ Missing');
console.log('  API Secret:', process.env.X_API_SECRET ? '✅ Found' : '❌ Missing');
console.log('  Access Token:', process.env.X_ACCESS_TOKEN ? '✅ Found' : '❌ Missing');
console.log('  Access Secret:', process.env.X_ACCESS_SECRET ? '✅ Found' : '❌ Missing');
console.log('  Bearer Token:', process.env.X_BEARER_TOKEN ? '✅ Found' : '❌ Missing');

// Check Solana configuration
console.log('\n💎 Solana:');
console.log('  RPC URL:', process.env.SOLANA_RPC_URL || '❌ Missing');
console.log('  Private Key:', process.env.SOLANA_PRIVATE_KEY ? '✅ Found' : '❌ Missing');

if (process.env.SOLANA_PRIVATE_KEY) {
  try {
    const privateKeyBytes = bs58.decode(process.env.SOLANA_PRIVATE_KEY);
    const wallet = Keypair.fromSecretKey(privateKeyBytes);
    console.log('  Wallet Address:', wallet.publicKey.toString());
    console.log('  ✅ Wallet loaded successfully');
  } catch (error) {
    console.log('  ❌ Error loading wallet:', error.message);
  }
}

// Check AI configuration
console.log('\n🤖 Claude AI:');
console.log('  API Key:', process.env.ANTHROPIC_API_KEY ? '✅ Found' : '❌ Missing');

// Check wallet balance
if (process.env.SOLANA_PRIVATE_KEY) {
  console.log('\n💰 Checking Wallet Balance...');

  (async () => {
    try {
      const connection = new Connection(process.env.SOLANA_RPC_URL, 'confirmed');
      const privateKeyBytes = bs58.decode(process.env.SOLANA_PRIVATE_KEY);
      const wallet = Keypair.fromSecretKey(privateKeyBytes);

      const balance = await connection.getBalance(wallet.publicKey);
      const solBalance = balance / 1_000_000_000;

      console.log(`  Balance: ${solBalance} SOL`);

      if (solBalance < 0.01) {
        console.log('  ⚠️  Warning: Low balance! Add more SOL to create tokens');
      } else if (solBalance < 0.1) {
        console.log('  ⚠️  Sufficient for testing, but add more for production');
      } else {
        console.log('  ✅ Good balance for token creation');
      }

      console.log('\n🔗 View wallet on Solscan:');
      console.log(`  https://solscan.io/account/${wallet.publicKey.toString()}`);

      console.log('\n✅ Configuration verification complete!');
      console.log('\n🚀 Ready to deploy to Railway.app');
      console.log('   See RAILWAY_DEPLOYMENT.md for instructions');

    } catch (error) {
      console.log('  ❌ Error checking balance:', error.message);
    }
  })();
} else {
  console.log('\n❌ Cannot check balance without private key');
}
