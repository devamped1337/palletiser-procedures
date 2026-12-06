# Start a simple local web server (no Python needed) so the training app works on PC + phone.
# Serves the project folder so photos under line-2 / line-3 load correctly.

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8080
$prefix = "http://localhost:$port/"

Write-Host ""
Write-Host "Palletiser training app" -ForegroundColor Cyan
Write-Host "Serving: $root"
Write-Host ""
Write-Host "On this PC open:  http://localhost:$port/app/" -ForegroundColor Green
Write-Host "On phone (same Wi-Fi): http://<this-PC-IP>:$port/app/"
Write-Host "  Tip: run  ipconfig  and use the IPv4 Address"
Write-Host ""
Write-Host "Press Ctrl+C to stop."
Write-Host ""

# MIME types we need
$mimes = @{
  ".html" = "text/html; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png"  = "image/png"
  ".webp" = "image/webp"
  ".svg"  = "image/svg+xml"
  ".ico"  = "image/x-icon"
  ".md"   = "text/plain; charset=utf-8"
  ".txt"  = "text/plain; charset=utf-8"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
try {
  $listener.Start()
} catch {
  Write-Host "Could not start on port $port. Try closing whatever is using it, or run PowerShell as your user (not blocked)." -ForegroundColor Red
  Write-Host $_.Exception.Message
  exit 1
}

# Open browser to the app
try {
  Start-Process "http://localhost:$port/app/"
} catch {}

while ($listener.IsListening) {
  $context = $listener.GetContext()
  $request = $context.Request
  $response = $context.Response

  try {
    $rel = [Uri]::UnescapeDataString($request.Url.AbsolutePath.TrimStart("/"))
    if ([string]::IsNullOrWhiteSpace($rel)) { $rel = "app/index.html" }
    if ($rel.EndsWith("/")) { $rel = $rel + "index.html" }

    # Block path escape
    $full = [System.IO.Path]::GetFullPath((Join-Path $root $rel))
    if (-not $full.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase)) {
      $response.StatusCode = 403
      $buf = [Text.Encoding]::UTF8.GetBytes("Forbidden")
      $response.OutputStream.Write($buf, 0, $buf.Length)
    } elseif (-not (Test-Path -LiteralPath $full -PathType Leaf)) {
      $response.StatusCode = 404
      $buf = [Text.Encoding]::UTF8.GetBytes("Not found: $rel")
      $response.ContentType = "text/plain; charset=utf-8"
      $response.OutputStream.Write($buf, 0, $buf.Length)
    } else {
      $ext = [System.IO.Path]::GetExtension($full).ToLowerInvariant()
      $response.ContentType = if ($mimes.ContainsKey($ext)) { $mimes[$ext] } else { "application/octet-stream" }
      $bytes = [System.IO.File]::ReadAllBytes($full)
      $response.ContentLength64 = $bytes.Length
      $response.StatusCode = 200
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    }
  } catch {
    $response.StatusCode = 500
    $buf = [Text.Encoding]::UTF8.GetBytes("Server error")
    try { $response.OutputStream.Write($buf, 0, $buf.Length) } catch {}
  } finally {
    try { $response.OutputStream.Close() } catch {}
  }
}
