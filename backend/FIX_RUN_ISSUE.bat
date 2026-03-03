@echo off
echo "Attempting to run SmartRideShare Backend..."

:: Try to find Java
where java >nul 2>nul
if %errorlevel% neq 0 (
    echo "Java not found in PATH. Please ensure Java is installed and added to PATH."
    pause
    exit /b
)

echo "Java found. Compiling and Running..."

:: Basic compilation (skip if Maven is missing, but this is a fallback)
:: Since we can't reliably run mvn, we will try to use the java command directly if the jar exists, 
:: but since it's source, we really need Maven.

:: If the user has the Java Extension Pack, they SHOULD have Maven embedded in VS Code.
:: The error 'No delegateCommandHandler' suggests the extension is glitchy.

echo "Please try the following in VS Code:"
echo "1. Press Ctrl+Shift+P (Command Palette)"
echo "2. Type 'Java: Clean Java Language Server Workspace'"
echo "3. Click 'Restart and Delete'"
echo "4. Wait for the project to re-import (watch bottom bar)"
echo "5. Try running BackendApplication.java again"

pause
