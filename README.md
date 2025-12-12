# Consultant CLI / CLI per Consulenti IT

[English 🇬🇧](#english) | [Italiano 🇮🇹](#italiano)

---

<a name="english"></a>
## English 🇬🇧

### Description
A command-line toolkit designed for IT Consultants to automate daily workflows, generate mock documents, and perform quick checks.

### Features
- **Invoice Generation**: Create PDF invoices quickly (mock implementation).
- **SEO Audit**: Basic checklist and site analysis.
- **Reporting**: Generate weekly status reports.

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Link the package globally** (for local development):
   ```bash
   npm link
   ```

### Usage

```bash
# Generate a mock invoice
node index.js invoice "Client Name" 500

# Run a mock SEO audit
node index.js audit https://example.com
```

---

<a name="italiano"></a>
## Italiano 🇮🇹

### Descrizione
Un toolkit da riga di comando (CLI) progettato per Consulenti IT per automatizzare i flussi di lavoro quotidiani, generare documenti di test ed eseguire controlli rapidi.

### Funzionalità
- **Generazione Fatture**: Crea fatture PDF velocemente (implementazione mock).
- **Audit SEO**: Checklist di base e analisi del sito.
- **Reportistica**: Genera report di stato settimanali.

### Installazione

1. **Installa le dipendenze**:
   ```bash
   npm install
   ```

2. **Collega il pacchetto globalmente** (per sviluppo locale):
   ```bash
   npm link
   ```

### Utilizzo

```bash
# Genera una fattura mock
node index.js invoice "Nome Cliente" 500

# Esegui un audit SEO mock
node index.js audit https://example.com
```
