# Publishing n8n-nodes-derrick

The package is published to npm by `.github/workflows/publish.yml` when a GitHub release is published. Never run `npm publish` locally: n8n only verifies packages published from GitHub Actions with provenance.

## First publish (the package does not exist on npm yet)

Trusted publishing can only be configured on a package that already exists, so the first version goes out with a token. npm is removing tokens that bypass two-factor auth for publishing in January 2027, so this has to happen before then.

1. On npmjs.com, with the account that will own the package: avatar > Access Tokens > Generate New Token (granular). Permission: Read and write. Packages: all packages (the package does not exist yet). Enable "Bypass two-factor authentication". Short expiry (7 days).
2. GitHub > this repo > Settings > Secrets and variables > Actions > New repository secret: name `NPM_TOKEN`, paste the token.
3. Create the release (the tag must match `version` in `package.json`, the workflow checks it):

   ```bash
   gh release create v0.1.0 -R DerrickAppOrg/n8n-nodes-derrick --title "v0.1.0" --notes "First release: Derrick community node for n8n."
   ```

4. Check the run (`gh run list -R DerrickAppOrg/n8n-nodes-derrick --limit 1`) and that https://www.npmjs.com/package/n8n-nodes-derrick is live.

## Switch to trusted publishing (right after the first publish)

1. npmjs.com > package `n8n-nodes-derrick` > Settings > Trusted Publisher > GitHub Actions: organization `DerrickAppOrg`, repository `n8n-nodes-derrick`, workflow `publish.yml`.
2. In the same settings, set publishing access to require two-factor auth and disallow tokens.
3. Delete the npm token, then delete the `NPM_TOKEN` secret on GitHub. The workflow needs no change: npm uses OIDC first.

## Later releases

Bump `version` in `package.json` in a PR, merge, then `gh release create vX.Y.Z`. The workflow runs `npm run release` (`n8n-node release`): in CI it lints, builds and publishes with provenance. `npm publish` run by hand is blocked by `n8n-node prerelease`.

Tooling comes from n8n's own CLI (`@n8n/node-cli`): `npm run dev` starts a local n8n with the node loaded, `npm run lint` runs n8n's community-node rules (the same ones the verification checks).

## n8n verification

Once the package is on npm, submit it on the n8n Creator Portal: https://creators.n8n.io/nodes
