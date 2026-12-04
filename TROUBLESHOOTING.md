# Troubleshooting

### `EACCES` during installation

If the GitHub Release install command fails with `EACCES`, your account may lack write access to npm’s global installation directory.

npm recommends installing Node.js and npm with a Node version manager. On macOS and Linux, you can also configure npm to install global packages in your home directory. Follow [npm’s guide to resolving global installation permissions](https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally/).

After completing the setup, retry the [GitHub Release install command](README.md#install-from-github-releases) from your regular terminal.

### `EEXIST` error

Make sure you are using an active version of Node.js. Active versions can be found [here](https://nodejs.org/en/about/releases/).
