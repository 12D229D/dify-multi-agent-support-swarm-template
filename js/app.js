/**
 * app.js
 * Controller for Dify / n8n Multi-Agent Support Swarm Simulator.
 */

import { SAMPLE_SCENARIOS, SwarmWorkflowEngine } from './swarm-workflow-engine.js';
import { DBSqlite } from './db-sqlite.js';

class SwarmApp {
  constructor() {
    this.engine = new SwarmWorkflowEngine();
    this.db = new DBSqlite();

    this.dom = {
      scenarioSelect: document.getElementById('scenario-select'),
      inputMessage: document.getElementById('input-ticket-message'),
      btnProcess: document.getElementById('btn-process-ticket'),
      btnExportSql: document.getElementById('btn-export-sql'),
      swarmCanvas: document.getElementById('swarm-canvas-steps'),
      finalResponseBox: document.getElementById('final-response-box'),
      badgeStatus: document.getElementById('ticket-status-badge'),
      valSentiment: document.getElementById('val-sentiment'),
      valTokens: document.getElementById('val-tokens'),
      templateViewer: document.getElementById('template-viewer'),
      templateSelect: document.getElementById('template-select')
    };

    this.bindEvents();
    this.loadScenario(SAMPLE_SCENARIOS[0]);
    this.updateTemplateView();
  }

  bindEvents() {
    this.dom.scenarioSelect.addEventListener('change', () => {
      const found = SAMPLE_SCENARIOS.find(s => s.id === this.dom.scenarioSelect.value);
      if (found) this.loadScenario(found);
    });

    this.dom.btnProcess.addEventListener('click', () => {
      this.runWorkflow();
    });

    this.dom.btnExportSql.addEventListener('click', () => {
      const sql = this.db.exportSQL();
      const blob = new Blob([sql], { type: 'text/sql' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `support_swarm_tickets_${Date.now()}.sql`;
      a.click();
    });

    this.dom.templateSelect.addEventListener('change', () => {
      this.updateTemplateView();
    });
  }

  loadScenario(scenario) {
    this.dom.inputMessage.value = scenario.userMessage;
  }

  runWorkflow() {
    const text = this.dom.inputMessage.value.trim();
    if (!text) return;

    const result = this.engine.processTicket(text);
    const totalTokens = result.traces.reduce((sum, t) => sum + t.tokens, 0);

    // Update Telemetry Header
    this.dom.valSentiment.textContent = result.sentiment.toFixed(2);
    this.dom.valTokens.textContent = `${totalTokens} tokens`;
    this.dom.badgeStatus.textContent = result.status;
    this.dom.badgeStatus.className = `status-badge ${result.status.toLowerCase()}`;

    // Render Nodes Flow Execution
    this.dom.swarmCanvas.innerHTML = result.traces.map((t, idx) => `
      <div class="agent-step-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:0.8rem; color:var(--agent-gold);">${t.agent}</strong>
          <span style="font-size:0.65rem; color:var(--text-muted);">${t.latencyMs}ms | ${t.tokens} tok</span>
        </div>
        <div style="font-size:0.75rem; color:var(--text-main); margin-top:0.25rem;">
          ${t.action}
        </div>
      </div>
    `).join('');

    // Render Final Response Box
    this.dom.finalResponseBox.textContent = result.finalResponse;

    // Persist to SQLite
    this.db.logTicket({
      message: text,
      sentiment: result.sentiment,
      intent: result.intent,
      status: result.status
    });
  }

  updateTemplateView() {
    const val = this.dom.templateSelect.value;
    if (val === 'dify') {
      this.dom.templateViewer.textContent = `# dify-support-swarm-dsl.yml
app:
  name: "support-swarm-orchestrator"
  mode: "workflow"
workflow:
  nodes:
    - id: "guardrail-agent"
      type: "llm"
      title: "Guardrail & Sentiment Triage"
    - id: "rag-researcher-agent"
      type: "knowledge-retrieval"
      score_threshold: 0.82
    - id: "hitl-escalation-node"
      type: "human-in-the-loop"`;
    } else {
      this.dom.templateViewer.textContent = `// n8n-support-swarm.json
{
  "name": "n8n Multi-Agent Support Swarm",
  "nodes": [
    { "type": "webhook", "name": "Inbound Ticket" },
    { "type": "agent", "name": "Sentiment Triage & Safety" },
    { "type": "if", "name": "HITL Filter (< -0.6)" },
    { "type": "vectorStore", "name": "RAG Knowledge Retrieval" },
    { "type": "slack", "name": "HITL Human Escalation Gate" }
  ]
}`;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new SwarmApp();
});
