# Local push protection

From the repository root, use a terminal or Git Bash on Windows.

    sh .githooks/install.sh

Use `sh .githooks/install.sh main` for main only or `sh .githooks/install.sh both` for main and feature/database-schema. Repeat per clone. The installer copies the reviewed hook into Git's local hooks directory. Run it again to switch scope.

Fast-forward updates that pass the script check are allowed. Deletions and history rewrites fail for protected destinations. If Git cannot verify ancestry, fetch and integrate the remote work first. One blocked update stops the whole push. Existing custom hooks require manual integration. This safeguard cannot enforce rules on other clones, GitHub's website, API clients or clients that skip hooks.

## Script checks

Run the installer again after updating to replace the original hook. Review hook changes first.
Every pushed branch tip is checked for previously observed startup files, folder-open tasks,
Maven execution plugins, and unusually long or hidden code in selected text files.
Run `sh .githooks/pre-push --scan HEAD` to check a committed snapshot locally.
Review flagged files before pushing. Legitimate generated files can also trigger a warning.

GitHub Actions checks pushes after acceptance and checks pull requests. It does not undo a push.
These checks do not cover every intermediate commit, dependency, or form of malicious code.
