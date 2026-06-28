Set WshShell = CreateObject("WScript.Shell")
strDesktop = WshShell.SpecialFolders("Desktop")
Set oShellLink = WshShell.CreateShortcut(strDesktop & "\我的待办清单.lnk")

' 获取当前脚本所在目录
strCurrentDir = Left(WScript.ScriptFullName, InStrRev(WScript.ScriptFullName, "\"))
strExePath = strCurrentDir & "dist\todo-app-win32-x64\todo-app.exe"

oShellLink.TargetPath = strExePath
oShellLink.Description = "我的待办清单"
oShellLink.WorkingDirectory = strCurrentDir & "dist\todo-app-win32-x64"
oShellLink.IconLocation = strExePath & ",0"
oShellLink.Save

Set oShellLink = Nothing
Set WshShell = Nothing

MsgBox "桌面快捷方式已创建成功！" & vbCrLf & vbCrLf & "双击桌面上的 '我的待办清单' 即可启动应用。", vbInformation, "完成"