# Create sample SMS data for demonstration
# This creates a small sample dataset so you can test the training script
# Later, replace this with the real UCI SMS Spam Collection dataset

import pandas as pd

# Sample SMS messages for demonstration
sample_data = [
    # Ham messages
    ["ham", "How are you doing today?"],
    ["ham", "Can we meet at 5pm for dinner?"],
    ["ham", "Thanks for the help with homework"],
    ["ham", "Happy birthday! Hope you have a great day"],
    ["ham", "Are you coming to the party tonight?"],
    ["ham", "Please call me when you get this message"],
    ["ham", "Good morning! Have a nice day at work"],
    ["ham", "Can you pick up milk on your way home?"],
    ["ham", "The meeting is rescheduled to tomorrow"],
    ["ham", "Love you too. See you soon."],
    
    # Spam messages
    ["spam", "FREE! Win a $1000 gift card! Click here now!"],
    ["spam", "Congratulations! You've won a lottery! Call now!"],
    ["spam", "URGENT: Your account will be closed. Click link"],
    ["spam", "Make money fast! Work from home opportunity!"],
    ["spam", "Free ringtones! Text STOP to unsubscribe"],
    ["spam", "You have won $5000! Claim your prize now!"],
    ["spam", "SALE! 50% off everything! Limited time only!"],
    ["spam", "Your loan is approved! Get cash today!"],
    ["spam", "Winner! You've been selected for a special offer"],
    ["spam", "Free phone! Just pay shipping and handling"]
]

# Create DataFrame
df = pd.DataFrame(sample_data, columns=['v1', 'v2'])

# Add some duplicate entries to make it larger
sample_data_extended = sample_data * 10  # Repeat 10 times
df = pd.DataFrame(sample_data_extended, columns=['v1', 'v2'])

# Save as CSV
df.to_csv('spam_data.csv', index=False)
print(f"✅ Sample dataset created with {len(df)} messages")
print(f"📧 Ham messages: {len(df[df['v1'] == 'ham'])}")
print(f"🚨 Spam messages: {len(df[df['v1'] == 'spam'])}")
print("📁 Saved as 'spam_data.csv'")
print("\n⚠️  Note: This is sample data for testing.")
print("   For real results, download the UCI SMS Spam Collection dataset.")