# Great Gobbler 5K

This is the source code for greatgobbler5k.com.

## Developing

```shell
npm ci # pull down packages
npm run dev # start development server

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```shell
npm run build
```

You can preview the production build with:

```shell
npm run preview
```

## Testing

```shell
npm run playwright:install # once, to install the headless browser the tests use
npm test # unit tests
npm run test:e2e:build # build, then test layouts, behaviour and accessibility
```

`npm run lint` and `npm run check` check formatting, linting and types.
