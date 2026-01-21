# Testing Locally Before Railway Deployment

## Quick Test (Recommended)

### 1. Verify Configuration

```bash
node verify-config.js
```

This checks:
- ✅ All environment variables loaded
- ✅ Wallet accessible
- ✅ API keys present
- ✅ Wallet balance

### 2. Test AI Token Naming

```bash
export $(grep -v '^#' .env | xargs)
node test-naming.js
```

This tests:
- ✅ Claude AI generates token names
- ✅ Literal naming works ("$100,000" format)
- ✅ API connection successful

Expected output:
```
✅ Generated Token:
   Name: "$100,000"
   Symbol: "BTCH"
   Description: Bitcoin reaches $100,000
```

### 3. Test Full Bot (Dry Run - No Token Launch)

Create a test file that doesn't launch tokens:

```bash
export $(grep -v '^#' .env | xargs)
node test-bot.js
```

## Full Test (With Token Launch)

⚠️ **WARNING**: This will actually create tokens and spend SOL!

### Run the Bot

```bash
# Load environment variables and run
./run.sh
```

Or manually:
```bash
export $(grep -v '^#' .env | xargs)
node index.js
```

### What to Watch For

**Successful Startup:**
```
Bot initialized successfully!
Loaded wallet from environment variable
Wallet: EgNGuC7wxz8nPQhAjgBFsMuvtZQWu4ozqrVypeQ5B7r6
Twitter monitor initialized
Monitoring accounts: AP, Reuters, BBCBreaking, ...

--- Checking for new tweets ---
Found 0 new tweet(s)
```

**When Tweet is Found:**
```
Found 1 new tweet(s)
New tweet from @CoinDesk:
Bitcoin reaches $100,000 ...

✅ Tweet triggers token launch!
Generating token metadata with AI...

AI Generated Metadata:
  Name: "$100,000"
  Symbol: "BTCH"
  Description: Bitcoin reaches new all-time high

=== LAUNCHING TOKEN ===
Name: $100,000
Symbol: BTCH
Creating token...
Token launched successfully!
Mint: 7xKXt...
Transaction: 5Kj9p...
```

### Stop the Bot

Press `Ctrl+C` to stop.

## Test Without Launching Tokens

To test without actually creating tokens, comment out the launch:

1. Open `index.js`
2. Find line ~210 with `await this.launchToken(analysis.tokenInfo);`
3. Comment it out:
   ```javascript
   // await this.launchToken(analysis.tokenInfo);
   console.log('Would launch token:', analysis.tokenInfo);
   ```
4. Run the bot
5. It will detect tweets and show what it would do, but won't create tokens

## Common Issues

### "Anthropic API Key check: NOT FOUND"

**Fix:** Make sure you're exporting environment variables:
```bash
export $(grep -v '^#' .env | xargs)
node index.js
```

Or use the run script:
```bash
./run.sh
```

### "X API credentials invalid"

**Fix:** Check your `.env` file has the correct Twitter API credentials.

### "PumpSdk is not a constructor"

**Fix:** Already fixed! Make sure you have the latest code.

### "Insufficient SOL balance"

**Fix:** Fund your wallet:
```
Address: EgNGuC7wxz8nPQhAjgBFsMuvtZQWu4ozqrVypeQ5B7r6
Fund with at least 0.1 SOL for testing
```

## Testing Checklist

Before deploying to Railway:

- [ ] Run `node verify-config.js` - All checks pass
- [ ] Run `node test-naming.js` - AI generates names correctly
- [ ] Run bot locally for 5-10 minutes - No errors
- [ ] Check logs for successful tweet monitoring
- [ ] Wallet has sufficient SOL
- [ ] If testing token creation: verified transaction on Solscan

## Files for Testing

- `verify-config.js` - Check configuration
- `test-ai.js` - Test AI connection
- `test-naming.js` - Test token name generation
- `run.sh` - Run the full bot

## After Testing

Once everything works locally:

1. Stop the bot (Ctrl+C)
2. Push to GitHub
3. Deploy on Railway
4. Add the same environment variables on Railway
5. Watch Railway logs for same output

## Quick Command Summary

```bash
# Verify config
node verify-config.js

# Test AI naming
export $(grep -v '^#' .env | xargs) && node test-naming.js

# Run bot (full test)
./run.sh

# Run bot manually
export $(grep -v '^#' .env | xargs) && node index.js
```
