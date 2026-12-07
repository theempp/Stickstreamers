# Remotion video

## Project accounts

- YouTube — [@Stickstreamers](https://www.youtube.com/@Stickstreamers)
- Instagram — [@stickstreamers_](https://www.instagram.com/stickstreamers_/)

<p align="center">
  <a href="https://github.com/remotion-dev/logo">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-dark.apng">
      <img alt="Animated Remotion Logo" src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif">
    </picture>
  </a>
</p>

Welcome to your Remotion project!

## Commands

On this Windows workstation, launch Remotion from `R:\my-film`. The drive
points to the Sticks folder and avoids a bundler path error caused by the
`!` in the Windows profile path. If the mapping is missing after a restart,
restore it from PowerShell before starting Studio.

```powershell
subst.exe R: "$env:USERPROFILE\Desktop\Sticks"
Set-Location -LiteralPath 'R:\my-film'
```

**Install Dependencies**

```console
npm i --loglevel=error
```

**Start Preview**

```console
npm run dev
```

**Render video**

```console
npx remotion render
```

**Upgrade Remotion**

```console
npx remotion upgrade
```

## Docs

Get started with Remotion by reading the [fundamentals page](https://www.remotion.dev/docs/the-fundamentals).

## Help

We provide help on our [Discord server](https://discord.gg/6VzzNDwUwV).

## Issues

Found an issue with Remotion? [File an issue here](https://github.com/remotion-dev/remotion/issues/new).

## License

Note that for some entities a company license is needed. [Read the terms here](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
