-- schema.sql
-- Dify / n8n Multi-Agent Support Swarm Persistence

CREATE TABLE IF NOT EXISTS support_tickets (
  id TEXT PRIMARY KEY,
  user_email TEXT NOT NULL,
  raw_message TEXT NOT NULL,
  sentiment_score REAL NOT NULL, -- -1.0 to 1.0
  intent TEXT NOT NULL,          -- BILLING, BUG, DOCS, REFUND, ATTACK
  resolution_status TEXT NOT NULL, -- RESOLVED_AI, ESCALATED_HITL, BLOCKED
  csat_score INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS agent_traces (
  id TEXT PRIMARY KEY,
  ticket_id TEXT NOT NULL,
  agent_name TEXT NOT NULL,
  action_taken TEXT NOT NULL,
  tokens_consumed INTEGER NOT NULL,
  latency_ms INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ticket_id) REFERENCES support_tickets(id)
);

CREATE TABLE IF NOT EXISTS kb_articles (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  content_markdown TEXT NOT NULL,
  embedding_vector_id TEXT
);
