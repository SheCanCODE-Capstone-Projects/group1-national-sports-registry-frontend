# Local push protection

From the repository root, use a terminal or Git Bash on Windows.

    sh .githooks/install.sh

Use `sh .githooks/install.sh main` for main only or `sh .githooks/install.sh both` for main and feature/database-schema. Repeat per clone. The installer copies the reviewed hook into Git's local hooks directory. Run it again to switch scope.

Normal fast-forward updates pass. Deletions and history rewrites fail for protected destinations. If Git cannot verify ancestry, fetch and integrate the remote work first. One blocked update stops the whole push. Existing custom hooks require manual integration. This safeguard cannot enforce rules on other clones, GitHub's website, API clients or clients that skip hooks.
