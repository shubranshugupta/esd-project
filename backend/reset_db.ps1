$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$envFile = Join-Path $here '.env'
$dbDir = Join-Path $here 'src\main\resources\db'
$mysql = 'C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe'
if (-not (Test-Path $mysql)) { $mysql = 'mysql' }

$vars = @{}
if (Test-Path $envFile) {
    Get-Content $envFile | Where-Object { $_ -match '^\s*[A-Za-z_][A-Za-z0-9_]*\s*=' } | ForEach-Object {
        $k, $v = $_ -split '=', 2
        $vars[$k.Trim()] = $v.Trim()
    }
}
$user = if ($vars['DB_USERNAME']) { $vars['DB_USERNAME'] } else { 'root' }
if (-not $vars.ContainsKey('DB_PASSWORD')) { throw "DB_PASSWORD is missing in $envFile" }
$env:MYSQL_PWD = $vars['DB_PASSWORD']

function Invoke-Sql([string]$database, [string]$file) {
    Write-Host "  running $(Split-Path -Leaf $file)"
    Get-Content $file -Raw | & $mysql -u $user --default-character-set=utf8mb4 $database
    if ($LASTEXITCODE -ne 0) { throw "Failed: $file" }
}

try {
    Write-Host "Recreating database academic_erp (user: $user)"
    & $mysql -u $user -e "DROP DATABASE IF EXISTS academic_erp; CREATE DATABASE academic_erp CHARACTER SET utf8mb4;"
    if ($LASTEXITCODE -ne 0) { throw 'Could not create database. Check DB_USERNAME / DB_PASSWORD in .env' }

    Invoke-Sql 'academic_erp' (Join-Path $dbDir 'create_tables.sql')
    Invoke-Sql 'academic_erp' (Join-Path $dbDir 'alter_tables.sql')
    Invoke-Sql 'academic_erp' (Join-Path $dbDir 'insert_data.sql')

    & $mysql -u $user academic_erp -e "SELECT 'domains' t, COUNT(*) n FROM domains UNION ALL SELECT 'courses', COUNT(*) FROM courses UNION ALL SELECT 'students', COUNT(*) FROM students UNION ALL SELECT 'employees', COUNT(*) FROM employees;"
    Write-Host 'Done.'
}
finally {
    Remove-Item Env:\MYSQL_PWD -ErrorAction SilentlyContinue
}
