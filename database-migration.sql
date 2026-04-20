-- Migration Script for User Accounts & Premium Subscriptions
-- You can run this file directly against your SQL Database (PostgreSQL / SQLite / MySQL).

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255), -- Nullable if allowing OAuth
    full_name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'user', -- 'user', 'admin'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS subscriptions (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    plan_tier VARCHAR(50) DEFAULT 'free', -- 'free', 'premium_pro', 'premium_business'
    status VARCHAR(50) DEFAULT 'active', -- 'active', 'canceled', 'expired'
    credits_balance INT DEFAULT 50, -- For premium tools (AI generation, heavy conversions)
    stripe_customer_id VARCHAR(255),
    stripe_subscription_id VARCHAR(255),
    current_period_end TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS tool_usage_logs (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    tool_id VARCHAR(100) NOT NULL,
    bytes_processed BIGINT DEFAULT 0,
    credits_used INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Indexing for fast lookups on usage limits and subscriptions
CREATE INDEX idx_user_subscriptions ON subscriptions(user_id, status);
CREATE INDEX idx_user_usage ON tool_usage_logs(user_id, created_at);
