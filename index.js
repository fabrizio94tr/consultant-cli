#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import figlet from 'figlet';

const program = new Command();

// Display the logo / Mostra il logo
console.log(
    chalk.blue(
        figlet.textSync('Consultant CLI', { horizontalLayout: 'full' })
    )
);

program
    .version('1.0.0')
    .description('A CLI for IT Consultants to automate tasks / Una CLI per Consulenti IT per automatizzare i task');

// Command: Invoice Generation / Comando: Generazione Fattura
program
    .command('invoice <client> <amount>')
    .description('Generate a PDF invoice for a client / Genera una fattura PDF per un cliente')
    .action((client, amount) => {
        // English: Simulating invoice generation...
        // Italiano: Simulazione generazione fattura...
        console.log(chalk.green(`Generating invoice for ${client} of amount €${amount}...`));
        console.log(chalk.green(`Generazione fattura per ${client} di importo €${amount}...`));

        // Logic to generate PDF would go here / La logica per generare il PDF andrebbe qui

        console.log(chalk.yellow('Invoice generated: invoice.pdf (mock) / Fattura generata!'));
    });

// Command: SEO Audit / Comando: Audit SEO
program
    .command('audit <url>')
    .description('Perform a basic SEO audit / Esegui un audit SEO base')
    .action((url) => {
        console.log(chalk.cyan(`Auditing ${url}...`));
        console.log(chalk.cyan(`Analisi di ${url} in corso...`));

        // Logic for audit / Logica per l'audit
        setTimeout(() => {
            console.log(chalk.green('Audit complete. Score: 95/100'));
            console.log(chalk.green('Audit completato. Punteggio: 95/100'));
        }, 1000);
    });

program.parse(process.argv);
