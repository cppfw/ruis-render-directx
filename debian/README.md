# ruis-render-directx — debian directory

This directory does **not** contain a Debian package.

`ruis-render-directx` is the DirectX 12 renderer for ruis and is **Windows-only**:
it requires the DirectX 12 / Windows SDK headers, the D3D12 runtime and an
HLSL compiler, so it cannot be packaged for Debian/Ubuntu (or any other
Linux distribution).

The directory still exists because **the debian changelog/version is the
primary location for the version** of this renderer: the CI
(`myci-deb-version.sh` / `myci-deb-version.ps1`) reads the version from
`debian/changelog` and applies it to the msys2/vcpkg/doxygen/pkg-config
packages, even though only the Windows builds of them are actually produced.

* `changelog` — the placeholder Debian changelog holding the project
  version (the first line of the file is parsed by the ci tooling; keep the
  `(major.minor.patch[-rev])` form in that line).
