// machine.test.js
import { interpret } from "xstate";
import { createDownloadMachine } from "./machine.js";

function runMachine(services, maxAttempts = 3) {
  return new Promise(resolve => {
    const machine = createDownloadMachine({ maxAttempts }, { services });
    const service = interpret(machine);

    service.onStop(() => resolve(service.state.value));
    service.start();
  });
}

test("успешный процесс", async () => {
  const result = await runMachine({
    downloadService: async () => ({ file: "data" }),
    validateService: async () => true
  });

  expect(result).toBe("success");
});

test("ошибка на download → fail", async () => {
  const result = await runMachine({
    downloadService: async () => { throw new Error("network"); },
    validateService: async () => true
  });

  expect(result).toBe("fail");
});

test("ошибка validate → retry → success", async () => {
  let attempts = 0;

  const result = await runMachine({
    downloadService: async () => ({ file: "data" }),
    validateService: async () => {
      attempts++;
      if (attempts === 1) throw new Error("invalid");
      return true;
    }
  });

  expect(result).toBe("success");
});

test("validate fails twice → retry twice → success", async () => {
  let attempts = 0;

  const result = await runMachine({
    downloadService: async () => ({ file: "data" }),
    validateService: async () => {
      attempts++;
      if (attempts <= 2) throw new Error("invalid");
      return true;
    }
  });

  expect(result).toBe("success");
});

test("validate fails twice → retry twice → success", async () => {
  let attempts = 0;

  const result = await runMachine({
    downloadService: async () => ({ file: "data" }),
    validateService: async () => {
      attempts++;
      if (attempts <= 2) throw new Error("invalid");
      return true;
    }
  });

  expect(result).toBe("success");
});

test("validate always fails → fail after maxAttempts", async () => {
  const result = await runMachine({
    downloadService: async () => ({ file: "data" }),
    validateService: async () => { throw new Error("invalid"); }
  });

  expect(result).toBe("fail");
});

test("validate always fails → fail after maxAttempts = 2", async () => {
  const result = await runMachine({
    downloadService: async () => ({ file: "data" }),
    validateService: async () => { throw new Error("invalid"); }
  }, 2);

  expect(result).toBe("fail");
});
