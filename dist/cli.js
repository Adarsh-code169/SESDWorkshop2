#!/usr/bin/env node
const { Command } = require('commander');
const axios = require('axios');
const program = new Command();
program
    .command('greet <name>')
    .action((name) => {
    console.log(`Hello, ${name}!`);
});
program
    .command('add <num1> <num2>')
    .action((num1, num2) => {
    const sum = Number(num1) + Number(num2);
    console.log(sum);
});
program
    .command("substract <num1> <num2>")
    .action((num1, num2) => {
    const sub = Number(num1) - Number(num2);
    console.log(sub);
});
program
    .command("jokes")
    .action(async () => {
    try {
        const res = await axios.get(`https://official-joke-api.appspot.com/random_joke`);
        console.log(res);
    }
    catch (err) {
        console.log(err);
    }
});
program.parse(process.argv);
