.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1453 --version
test:
	node --test tests/*.test.ts
demo: 
	./bin/ara1453 demo
grafico: 
	./bin/ara1453 grafico > assets/grafico.svg
serve: 
	./bin/ara1453 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1453 grafico > /tmp/ara1453-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1453-grafico-check.svg
	./bin/ara1453 demo > /dev/null
	./bin/ara1453 explore exemplo/gigantes.json > /dev/null
clean:
	rm -rf target __pycache__ node_modules bin/.ara1453-bin
	find . -name __pycache__ -type d -prune -exec rm -rf {} + 2>/dev/null || true
