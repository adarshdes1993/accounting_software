# ESLint Security Configuration

1. Install ESLint and the security plugin:
   ```sh
   npm install --save-dev eslint eslint-plugin-security
   ```
2. The `.eslintrc.json` file is pre-configured to use security rules.
3. To lint your code, run:
   ```sh
   npx eslint src
   ```
4. You can add or override security rules in `.eslintrc.json` under the `rules` section.
