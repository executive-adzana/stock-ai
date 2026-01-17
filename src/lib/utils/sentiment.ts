// Sentiment Analysis Utility (basic implementation without external dependencies)

interface SentimentResult {
    score: number; // -1 to 1
    label: 'positive' | 'negative' | 'neutral';
}

// Simple word-based sentiment analysis
const POSITIVE_WORDS = [
    'gain', 'gains', 'up', 'rise', 'rises', 'rose', 'surge', 'surges', 'surged',
    'rally', 'rallies', 'rallied', 'jump', 'jumps', 'jumped', 'soar', 'soars', 'soared',
    'strong', 'stronger', 'strength', 'bull', 'bullish', 'profit', 'profits', 'growth',
    'increase', 'increases', 'increased', 'positive', 'beat', 'beats', 'outperform',
    'outperforms', 'outperformed', 'exceed', 'exceeds', 'exceeded', 'record', 'high',
    'boom', 'booming', 'success', 'successful', 'win', 'wins', 'won', 'great', 'excellent',
];

const NEGATIVE_WORDS = [
    'loss', 'losses', 'down', 'drop', 'drops', 'dropped', 'fall', 'falls', 'fell',
    'plunge', 'plunges', 'plunged', 'decline', 'declines', 'declined', 'weak', 'weaker',
    'weakness', 'bear', 'bearish', 'crash', 'crashes', 'crashed', 'slump', 'slumps',
    'slumped', 'negative', 'miss', 'misses', 'missed', 'underperform', 'underperforms',
    'underperformed', 'disappoint', 'disappoints', 'disappointed', 'low', 'concern',
    'concerns', 'worried', 'worry', 'risk', 'risks', 'threat', 'threats', 'fail', 'fails',
    'failed', 'poor', 'bad', 'worse', 'worst',
];

export function analyzeSentiment(text: string): SentimentResult {
    if (!text) {
        return { score: 0, label: 'neutral' };
    }

    const lowerText = text.toLowerCase();
    const words = lowerText.split(/\s+/);

    let positiveCount = 0;
    let negativeCount = 0;

    words.forEach(word => {
        // Remove punctuation
        const cleanWord = word.replace(/[.,!?;:()]/g, '');

        if (POSITIVE_WORDS.includes(cleanWord)) {
            positiveCount++;
        }
        if (NEGATIVE_WORDS.includes(cleanWord)) {
            negativeCount++;
        }
    });

    const totalSentimentWords = positiveCount + negativeCount;

    if (totalSentimentWords === 0) {
        return { score: 0, label: 'neutral' };
    }

    // Calculate score between -1 and 1
    const score = (positiveCount - negativeCount) / totalSentimentWords;

    let label: 'positive' | 'negative' | 'neutral';
    if (score > 0.2) {
        label = 'positive';
    } else if (score < -0.2) {
        label = 'negative';
    } else {
        label = 'neutral';
    }

    return { score, label };
}

export function getSentimentColor(sentiment: 'positive' | 'negative' | 'neutral'): string {
    switch (sentiment) {
        case 'positive':
            return 'var(--color-success)';
        case 'negative':
            return 'var(--color-danger)';
        case 'neutral':
            return 'var(--text-muted)';
    }
}

export function getSentimentEmoji(sentiment: 'positive' | 'negative' | 'neutral'): string {
    switch (sentiment) {
        case 'positive':
            return '📈';
        case 'negative':
            return '📉';
        case 'neutral':
            return '➖';
    }
}
