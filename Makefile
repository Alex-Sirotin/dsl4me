.PHONY: xstate

# Полная пересборка и запуск тестов XState
xstate:
	$(MAKE) -C engines/xstate run-container

xstate-run:
	$(MAKE) -C engines/xstate run

