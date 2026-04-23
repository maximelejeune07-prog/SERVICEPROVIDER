$filePath = 'index.html'

# Restore backup first (the double-encoded but intact version)
Copy-Item ($filePath + '.bak') $filePath -Force
Write-Host 'Restored from backup'

# Use Windows-1252 (superset of ISO-8859-1, handles 0x80-0x9F bytes used by emoji UTF-8 sequences)
$cp1252 = [System.Text.Encoding]::GetEncoding('windows-1252')
$utf8NoBom = New-Object System.Text.UTF8Encoding $false

try {
    $garbled = [System.IO.File]::ReadAllText($filePath, [System.Text.Encoding]::UTF8)
    Write-Host ('Read ' + $garbled.Length + ' chars')

    # Re-encode as Windows-1252 to recover original UTF-8 bytes
    $originalBytes = $cp1252.GetBytes($garbled)
    Write-Host ('Re-encoded to ' + $originalBytes.Length + ' bytes')

    $fixed = [System.Text.Encoding]::UTF8.GetString($originalBytes)
    Write-Host ('Decoded to ' + $fixed.Length + ' chars')

    if ($fixed.Length -lt 1000) { throw 'Result too small, aborting' }
    if (-not $fixed.Contains('DOCTYPE')) { throw 'Result missing DOCTYPE, aborting' }

    [System.IO.File]::WriteAllText($filePath, $fixed, $utf8NoBom)
    Write-Host ('SUCCESS - file written: ' + $fixed.Length + ' chars')

} catch {
    Write-Host ('ERROR: ' + $_)
    Copy-Item ($filePath + '.bak') $filePath -Force
    Write-Host 'Backup restored'
}
