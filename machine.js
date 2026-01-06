// machine.js
import { Machine } from "xstate";

export const downloadMachine = Machine({
  id: "downloadProcess",
  initial: "download",

  states: {
    download: {
      invoke: {
        src: "downloadService",
        onDone: "validate",
        onError: "fail"
      }
    },

    validate: {
      invoke: {
        src: "validateService",
        onDone: "success",
        onError: "retry"
      }
    },

    retry: {
      after: {
        3000: "download"
      }
    },

    success: { type: "final" },
    fail: { type: "final" }
  }
});
