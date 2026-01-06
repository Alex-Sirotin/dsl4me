// index.js
import { interpret } from "xstate";
import { createDownloadMachine } from "./machine.js";
import { downloadService, validateService } from "./services.js";

const machine = createDownloadMachine(
  { 
    maxAttempts: 5
  },
  { 
    services: { 
      downloadService,
      validateService 
    }
  }
);

const service = interpret(machine);

service.onTransition(state => {
  console.log("STATE:", state.value);
});

service.onDone(() => {
  console.log("PROCESS FINISHED");
  process.exit(0);
});

service.start();
