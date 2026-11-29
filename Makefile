lint:
	npx oxlint && npx oxfmt --ignore-path=.oxfmtignore --check

lint-fix:
	npx oxfmt && npx oxlint --fix
install:
	npm ci
brain-games:
	node bin/brain-games.js

publish:
	npm publish --dry-run