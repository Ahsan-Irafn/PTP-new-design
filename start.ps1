$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    throw 'Install Node.js LTS first.'
}
npm install
if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed. Check npm registry access.' }
npm run dev
