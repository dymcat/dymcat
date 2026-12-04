chcp 65001
dymcat.exe -root "a" -exe "%~dp0a.exe" -cmd "%~nx0" -add *
if errorlevel 1 pause