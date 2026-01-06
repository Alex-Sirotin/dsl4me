// machine.js
import { Machine, assign } from "xstate";

export const createDownloadMachine = ({ maxAttempts = 3 } = {}, options = {}) =>
  Machine({
    id: "downloadProcess",
    initial: "download",

    context: {
      attempts: 0,
      maxAttempts
    },

    states: {
      download: {
        invoke: {
          src: "downloadService",
          onDone: "validate",
          onError: "fail"
        },
        entry: () => console.log("ENTER download")
      },

      validate: {
        invoke: {
          src: "validateService",
          onDone: "success",
          onError: "retry"
        },
        entry: () => console.log("ENTER validate")
      },

      retry: {
        entry: [
          assign({ attempts: (ctx) => ctx.attempts + 1 }), 
          () => console.log("ENTER retry")
        ],

        always: [
          { target: "fail", cond: (ctx) => ctx.attempts >= ctx.maxAttempts },
          { target: "download" }
        ]
      },

      success: { type: "final", entry: () => console.log("ENTER success") },
      fail: { type: "final", entry: () => console.log("ENTER fail") }
    }
  }, options);
