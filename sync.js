const { exec } = require("child_process");
const command = `"C:\\Program Files (x86)\\WinSCP\\WinSCP.exe" /log="C:\\tmp\\WinSCP.log" /ini=nul /script="C:\\Users\\vieir\\projetos\\economy\\fdguest-hotel\\sync.sftp"`
exec(command, (error, stdout, stderr) => {
    if (error) {
        console.log(`error: ${error.message}`);
        return;
    }
    if (stderr) {
        console.log(`stderr: ${stderr}`);
        return;
    }
    console.log(`stdout: ${stdout}`);
});