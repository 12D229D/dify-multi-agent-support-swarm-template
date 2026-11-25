# 🤖 Dify & n8n Multi-Agent Customer Support Swarm Template

Plantilla de orquestación multi-agente lista para importar en **Dify DSL (`.yml`) y n8n (`.json`)**, con simulador visual interactivo en HTML5 para modelar un enjambre autónomo de **4 subagentes especializados**:
1. **Guardrail & Sentiment Triage**: Filtro contra *Prompt Injections*, scoring de sentimiento ($-1.0$ a $+1.0$) y clasificación de intención.
2. **Hierarchical RAG Researcher**: Búsqueda vectorial documental con umbral de confianza $\ge 0.82$ para evitar alucinaciones.
3. **Action & Tool Executor (MCP)**: Consulta segura de pedidos y suscripciones en SQLite.
4. **Human-in-the-Loop (HITL) Escalation Gate**: Transferencia contextual a agentes humanos ante clientes muy frustrados o peticiones de reembolso.

---

## 🌟 Características

- **Plantillas Declarativas Listas para Importar**:
  - `templates/dify-support-swarm-dsl.yml`: Compatible con Dify Cloud y Self-Hosted.
  - `templates/n8n-support-swarm.json`: Compatible con n8n LangChain Nodes.
- **Simulador Interactivo**: Pruebas con escenarios preconfigurados (Consulta técnica, Reembolso frustrado y Ataque malicioso).
- **Telemetría de Tokens y Latencia**: Registro del consumo acumulado por cada nodo del flujo.
- **Persistencia en SQLite**: Esquema `schema.sql` y módulo `js/db-sqlite.js` para auditoría de tickets y trazas.

---

## 🏗️ Estructura del Proyecto

```text
dify-multi-agent-support-swarm-template/
├── index.html                           # Consola interactiva del enjambre y trazabilidad
├── css/
│   └── style.css                        # Estilos en paleta HSL oscura
├── js/
│   ├── swarm-workflow-engine.js         # Motor de ejecución de los 4 subagentes
│   ├── db-sqlite.js                     # Persistencia de tickets y exportador SQL
│   └── app.js                           # Controlador de la interfaz y telemetría
├── templates/
│   ├── dify-support-swarm-dsl.yml       # Plantilla YAML para Dify
│   └── n8n-support-swarm.json           # Plantilla JSON para n8n
├── schema.sql                           # Esquema SQLite de tickets y trazas
├── README.md                            # Documentación técnica
└── plan.md                              # Plan de arquitectura y versionado (v1.0.0)
```

---

## 🚀 Puesta en Marcha

1. Abra `index.html` en cualquier navegador web moderno.
2. Seleccione un escenario de prueba en el panel izquierdo (ej. *Cobro Indebido*).
3. Haga clic en **"🚀 Procesar en el Enjambre"**.
4. Observe la iluminación secuencial de los nodos en el panel central y la activación de la compuerta HITL.
5. Descargue la auditoría histórica pulsando en **"💾 Exportar Auditoría (.SQL)"**.
