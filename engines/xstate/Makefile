IMAGE_NAME = xstate-example

# Обычная сборка (с кэшем)
build:
	docker build -t $(IMAGE_NAME) .

# Полная пересборка (без кэша)
rebuild:
	docker build --no-cache -t $(IMAGE_NAME) .

# Запуск контейнера
test:
	docker run --rm $(IMAGE_NAME)

# Полный цикл: пересборка + запуск
run: rebuild test
