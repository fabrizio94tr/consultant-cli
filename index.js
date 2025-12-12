#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import figlet from 'figlet';

const program = new Command();

console.log(
    chalk.blue(
        figlet.textSync('Consultant CLI', { horizontalLayout: 'full' })
    )
);

program
    .version('1.0.0')
    .description('A CLI for IT Consultants to automate tasks');

program
    .command('invoice <client> <amount>')
    .description('Generate a PDF invoice for a client')
    .action((client, amount) => {
        console.log(chalk.green(`Generating invoice for ${client} of amount €${amount}...`));
        // Logic to generate PDF would go here
        console.log(chalk.yellow('Invoice generated: invoice.pdf (mock)'));
    });

program
    .command('audit <url>')
    .description('Perform a basic SEO audit')
    .action((url) => {
        console.log(chalk.cyan(`Auditing ${url}...`));
        // Logic for audit
        setTimeout(() => {
            console.log(chalk.green('Audit complete. Score: 95/100'));
        }, 1000);
    });

program.parse(process.argv);
