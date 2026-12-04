chcp 65001
b.exe -root "c" -exe "%~dp0c.exe" -cmd "%~nx0" -add !
if errorlevel 1 pause