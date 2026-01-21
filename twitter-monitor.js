// Load environment variables first
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const { TwitterApi } = require('twitter-api-v2');

class TwitterMonitor {
  constructor(accounts) {
    this.accounts = accounts;
    this.client = null;
    this.lastTweetIds = new Map();
  }

  async initialize() {
    // Initialize Twitter API client
    this.client = new TwitterApi({
      appKey: process.env.X_API_KEY,
      appSecret: process.env.X_API_SECRET,
      accessToken: process.env.X_ACCESS_TOKEN,
      accessSecret: process.env.X_ACCESS_SECRET,
    });

    // Initialize last tweet IDs for each account
    for (const username of this.accounts) {
      try {
        const user = await this.client.v2.userByUsername(username);
        const tweets = await this.client.v2.userTimeline(user.data.id, {
          max_results: 5,
          'tweet.fields': ['created_at', 'author_id']
        });

        if (tweets.data.data && tweets.data.data.length > 0) {
          this.lastTweetIds.set(username, tweets.data.data[0].id);
        }
      } catch (error) {
        console.error(`Error initializing monitor for @${username}:`, error.message);
      }
    }

    console.log('Twitter monitor initialized');
  }

  async getNewTweets() {
    const allNewTweets = [];

    for (const username of this.accounts) {
      try {
        const user = await this.client.v2.userByUsername(username);
        const userId = user.data.id;
        const lastTweetId = this.lastTweetIds.get(username);

        const params = {
          max_results: 10,
          'tweet.fields': ['created_at', 'author_id', 'public_metrics', 'attachments'],
          'user.fields': ['username'],
          'media.fields': ['url', 'preview_image_url', 'type'],
          'expansions': ['attachments.media_keys']
        };

        if (lastTweetId) {
          params.since_id = lastTweetId;
        }

        const tweets = await this.client.v2.userTimeline(userId, params);

        if (tweets.data.data && tweets.data.data.length > 0) {
          // Update last tweet ID
          this.lastTweetIds.set(username, tweets.data.data[0].id);

          // Add tweets with metadata
          for (const tweet of tweets.data.data) {
            allNewTweets.push({
              id: tweet.id,
              text: tweet.text,
              created_at: tweet.created_at,
              author_id: tweet.author_id,
              author_username: username,
              metrics: tweet.public_metrics,
              includes: tweets.includes || null
            });
          }
        }
      } catch (error) {
        console.error(`Error fetching tweets for @${username}:`, error.message);
      }
    }

    // Sort by creation time (oldest first)
    allNewTweets.sort((a, b) =>
      new Date(a.created_at) - new Date(b.created_at)
    );

    return allNewTweets;
  }

  async getUserInfo(username) {
    try {
      const user = await this.client.v2.userByUsername(username, {
        'user.fields': ['description', 'public_metrics', 'verified']
      });
      return user.data;
    } catch (error) {
      console.error(`Error fetching user info for @${username}:`, error.message);
      return null;
    }
  }
}

module.exports = TwitterMonitor;
