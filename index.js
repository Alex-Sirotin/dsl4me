// index.js
import { interpret } from "xstate";
import { downloadMachine } from "./machine.js";
import { downloadService, validateService } from "./services.js";

const service = interpret(
  downloadMachine.withConfig({
    services: {
      downloadService,
      validateService
    }
  })
);

service.onTransition(state => {
  console.log("STATE:", state.value);
});

service.onDone(() => {
  console.log("PROCESS FINISHED");
  process.exit(0);
});

service.start();
