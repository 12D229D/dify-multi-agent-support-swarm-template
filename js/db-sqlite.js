/**
 * db-sqlite.js
 * In-browser SQLite simulation for tickets and audit logs.
 */

export class DBSqlite {
  constructor() {
    this.key = 'support_swarm_tickets_log';
  }

  getTickets() {
    try {
      const data = localStorage.getItem(this.key);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  logTicket(ticketRecord) {
    const list = this.getTickets();
    list.unshift({
      id: 'TCK-' + Date.now(),
      timestamp: new Date().toISOString(),
      ...ticketRecord
    });
    if (list.length > 50) list.pop();
    try {
      localStorage.setItem(this.key, JSON.stringify(list));
    } catch (e) {
      console.warn('Storage quota', e);
    }
  }

  exportSQL() {
    const list = this.getTickets();
    let sql = `-- Support Swarm Tickets Export\n`;
    for (const t of list) {
      sql += `INSERT INTO support_tickets (id, user_email, raw_message, sentiment_score, intent, resolution_status, csat_score, created_at) VALUES ('${t.id}', 'cliente@demo.com', '${t.message.replace(/'/g, "''")}', ${t.sentiment}, '${t.intent}', '${t.status}', 5, '${t.timestamp}');\n`;
    }
    return sql;
  }
}
