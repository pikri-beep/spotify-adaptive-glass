param([switch]$CheckOnly)
$ErrorActionPreference='Stop'
$package=Get-AppxPackage -Name SpotifyAB.SpotifyMusic | Select-Object -First 1
if(!$package -or $package.Version -ne '1.314.3042.0'){throw 'Only Spotify Microsoft Store 1.314.3042.0 is supported.'}
$exe=(Get-Command Spotify.exe -CommandType Application).Source
$target=Join-Path $env:LOCALAPPDATA 'AdaptiveGlass-V6.3.1'
$shortcut=Join-Path ([Environment]::GetFolderPath('Desktop')) 'Adaptive Glass V6.3.1.lnk'
if($CheckOnly){$target=Join-Path $env:TEMP ('AdaptiveGlass-check-'+[guid]::NewGuid())}
if((Test-Path $target) -or (!$CheckOnly -and (Test-Path $shortcut))){throw 'Installation already exists. Move the previous copy before installing.'}
foreach($name in 'xpui','login'){
 $src=Join-Path $package.InstallLocation "Apps\$name.spa"
 $dst=Join-Path $target $name
 New-Item -ItemType Directory -Path $dst -Force |Out-Null
 tar.exe -xf $src -C $dst
 if($LASTEXITCODE){throw "Extraction failed for $name"}
}
$ui=Join-Path $target 'xpui'
foreach($name in 'glass.css','glass.js'){Copy-Item -LiteralPath (Join-Path $PSScriptRoot $name) -Destination $ui}
$file=Join-Path $ui 'index.html'
$html=[IO.File]::ReadAllText($file)
if(!$html.Contains('</head>')){throw 'Unsupported HTML.'}
[IO.File]::WriteAllText($file,$html.Replace('</head>','<link href="/glass.css" rel="stylesheet"><script defer src="/glass.js"></script></head>'),[Text.UTF8Encoding]::new($false))
if($CheckOnly){Write-Output $target;return}
$link=(New-Object -ComObject WScript.Shell).CreateShortcut($shortcut)
$link.TargetPath=$exe
$link.Arguments='--app-directory="'+$target+'"'
$link.IconLocation=(Join-Path $package.InstallLocation 'Spotify.exe')+',0'
$link.Save()
Write-Output 'Exit Spotify completely, then open Adaptive Glass V6.3.1 on the Desktop.'
