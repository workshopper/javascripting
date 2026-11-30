# Troubleshooting

### `EACCES` during installation

If `npm install -g javascripting` fails with `EACCES`, your account may lack write access to npm’s global installation directory. You can start the workshop directly:

```sh
npx javascripting
```

When an exercise asks you to run a workshop command, prefix it with `npx`, for example `npx javascripting verify introduction.js`.

If you prefer a global installation, npm recommends installing Node.js and npm with a Node version manager. On macOS and Linux, you can also configure npm to install global packages in your home directory. Follow [npm’s guide to resolving global installation permissions](https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally/).

After completing the setup, retry the installation from your regular terminal:

```sh
npm install -g javascripting
```

### `EEXIST` error

Make sure you are using an active version of Node.js. Active versions can be found [here](https://nodejs.org/en/about/releases/).
