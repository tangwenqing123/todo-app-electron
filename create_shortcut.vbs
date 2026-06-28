Set WshShell = CreateObject("WScript.Shell")
strDesktop = WshShell.SpecialFolders("Desktop")
Set oShellLink = WshShell.CreateShortcut(strDesktop & "\My Todo List.lnk")

strCurrentDir = Left(WScript.ScriptFullName, InStrRev(WScript.ScriptFullName, "\"))
strExePath = strCurrentDir & "dist\todo-app-win32-x64\todo-app.exe"

oShellLink.TargetPath = strExePath
oShellLink.Description = "My Todo List"
oShellLink.WorkingDirectory = strCurrentDir & "dist\todo-app-win32-x64"
oShellLink.IconLocation = strExePath & ",0"
oShellLink.Save

Set oShellLink = Nothing
Set WshShell = Nothing

MsgBox "Shortcut created successfully!", vbInformation, "Done"