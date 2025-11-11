import {Engine} from "./Engine"
const { Telegraf } = require('telegraf')
const { message } = require('telegraf/filters')

import {UI} from "./Engine"
import * as readline from "readline";

class console_ui implements UI {
  private stop: boolean = false;

  private rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  PrintMessage(message: string, answers: string[]): void{
    console.log(message)
  }
  
  GetInput(): Promise<string>{
    
    return new Promise(resolve => {
      this.rl.question("> ", answer => resolve(answer));
    });
  }

  Finish(): void{
    this.stop = true;
  }

  Is_done(): boolean{
    return this.stop;
  }
}

async function main() {
  console.log("Staring");
  const ui = new console_ui();
  const eng = new Engine("../test2.json", ui);

  while (!ui.Is_done()) {
    await eng.next_node(); 
  }
    console.log("Finish")
}

main();