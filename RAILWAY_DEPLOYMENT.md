# Railway.app Deployment Guide

## Environment Variables for Railway

Copy and paste these environment variables into your Railway project:

### X (Twitter) API Credentials
```
X_API_KEY=RFmvp7RjMwCX7pQDZ1U0FEPSp
X_API_SECRET=8q5nvD4HkBYACRq74cQPnZvBcfYXh5zMMyZDw5Orpjx5iJ8Tac
X_ACCESS_TOKEN=2955585333-AkJjWWwtsXM0Z9O2ar2kyGtfuyGWgAA8lQA8X48
X_ACCESS_SECRET=4LdGg3PP6pGjFVE3XZe0QWAf8tPad5qyYzkKsJcbZESBK
X_BEARER_TOKEN=AAAAAAAAAAAAAAAAAAAAAHsuwgEAAAAAuWnYIGD4lJLvE9cLHhmPlbn6N8g%3DuFmi1HEVWUR6IHz2fJZZQDjiEYWBxdXvASJLhMLucm4lTfeDJn
```

### Solana Configuration
```
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
SOLANA_PRIVATE_KEY=5zunTbGV9j4bRb8LLh4xyduzZCD2h66qFbso1dhd4SUnxf3V3NtDAeDjwSGxCZoKKMPRYjyk4yESjx1M2oepPdQa
```

### AI Configuration
```
ANTHROPIC_API_KEY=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
```

---

## Step-by-Step Deployment

### 1. Create Railway Account
1. Go to https://railway.app/
2. Sign up with GitHub or email
3. Create a new project

### 2. Deploy from GitHub (Recommended)

**Option A: Deploy from GitHub**
1. Push this code to a GitHub repository
2. In Railway, click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository
5. Railway will auto-detect the Node.js project

**Option B: Deploy with Railway CLI**
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
```

### 3. Add Environment Variables

In Railway dashboard:
1. Go to your project
2. Click on "Variables" tab
3. Click "Raw Editor"
4. Paste ALL the environment variables above
5. Click "Save"

Or add them one by one:
1. Click "+ New Variable"
2. Enter variable name and value
3. Repeat for all 8 variables

### 4. Configure Service

1. Go to "Settings" tab
2. Set "Start Command": `node index.js`
3. Set "Health Check Path": (leave empty for worker services)
4. Enable "Auto Deploy" if using GitHub

### 5. Deploy

1. Click "Deploy" button
2. Watch the build logs
3. Once deployed, check logs for:
   ```
   Bot initialized successfully!
   Wallet: <your_wallet_address>
   Monitoring accounts: AP, Reuters, ...
   ```

---

## Quick Copy-Paste for Railway Variables

**For Railway's "Raw Editor" (fastest method):**

```env
X_API_KEY=<your_x_api_key>
X_API_SECRET=<your_x_api_secret>
X_ACCESS_TOKEN=<your_x_access_token>
X_ACCESS_SECRET=<your_x_access_secret>
X_BEARER_TOKEN=<your_x_bearer_token>
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
SOLANA_PRIVATE_KEY=<your_solana_private_key>
ANTHROPIC_API_KEY=<your_anthropic_api_key>
```

---

## Monitoring Your Deployment

### Check Logs
1. In Railway dashboard, go to "Deployments"
2. Click on the active deployment
3. View real-time logs

### Expected Log Output
```
Bot initialized successfully!
Loaded wallet from environment variable
Wallet: <address>
Monitoring accounts: AP, Reuters, BBCBreaking, ...

--- Checking for new tweets ---
Found 0 new tweet(s)
```

### Verify It's Working
- Check logs every 60 seconds for "Checking for new tweets"
- When a tweet is found, you'll see:
  ```
  Found 1 new tweet(s)
  New tweet from @CoinDesk: ...
  Generating token metadata with AI...
  AI Generated Metadata: ...
  === LAUNCHING TOKEN ===
  ```

---

## Troubleshooting

### "Could not resolve authentication method"
- Make sure ALL environment variables are added to Railway
- Check for typos in variable names
- Redeploy after adding variables

### "X API credentials invalid"
- Verify all 5 X API variables are correct
- Check for URL encoding issues with BEARER_TOKEN
- Test credentials locally first

### "Insufficient SOL balance"
- Check wallet balance: https://solscan.io/account/<your_wallet>
- Fund the wallet with SOL
- Remember: needs SOL for transaction fees + Pump.fun creation fees

### Build Fails
- Check Railway logs for specific error
- Ensure package.json is correct
- Try deploying from a fresh git commit

---

## Cost Estimates

### Railway.app
- **Starter Plan**: $5/month (500 execution hours)
- **Developer Plan**: Free tier available (500 hours/month)
- Sufficient for this bot (runs 24/7 = ~720 hours/month)

### Bot Operating Costs
- **Claude API**: ~$3-15/month (depends on tweet volume)
- **Solana Fees**: ~0.000005 SOL per transaction
- **Pump.fun Fees**: Varies by platform

**Total Monthly**: ~$8-20 + token creation costs

---

## Production Checklist

Before deploying to mainnet:

- [ ] All environment variables added to Railway
- [ ] Wallet funded with sufficient SOL
- [ ] Tested locally with `./run.sh`
- [ ] Verified X API credentials work
- [ ] Checked Claude API has credits
- [ ] Reviewed monitored accounts list
- [ ] Set appropriate polling interval
- [ ] Enabled Railway auto-deploy (if using GitHub)

---

## Updating the Bot

### If Deployed from GitHub:
1. Push changes to GitHub
2. Railway auto-deploys (if enabled)
3. Watch deployment logs

### If Using Railway CLI:
```bash
railway up
```

### Update Environment Variables:
1. Go to Railway dashboard
2. Click "Variables"
3. Edit the variable
4. Click "Save"
5. Deployment will restart automatically

---

## Useful Railway Commands

```bash
# View logs
railway logs

# Check service status
railway status

# Restart service
railway restart

# Open dashboard
railway open
```

---

## Support

If you encounter issues:
1. Check Railway deployment logs
2. Verify all environment variables are set
3. Test locally with `./run.sh` first
4. Check wallet balance on Solscan

---

## Security Notes

- ✅ Never commit `.env` file to GitHub
- ✅ Use Railway's secret management for credentials
- ✅ Wallet private key is stored as environment variable
- ✅ Regular monitoring of bot activity recommended
- ✅ Set up alerts for wallet balance

---

## Quick Start Summary

1. **Create Railway project**: https://railway.app/
2. **Connect GitHub repo** or use Railway CLI
3. **Copy-paste environment variables** from above
4. **Click Deploy**
5. **Monitor logs** for successful token launches

Your bot will be running 24/7 on Railway, monitoring 26 news accounts and auto-launching tokens! 🚀
