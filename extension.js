const vscode = require('vscode');
const path = require('path');
const sound = require('sound-play');

function activate(context) {
    async function dispararCaos() {
        const somPath = path.join(context.extensionPath, "assets", "lobotomy.mp3");
        sound.play(somPath).catch(err => console.error(err));

        await vscode.commands.executeCommand('undo');

        const panel = vscode.window.createWebviewPanel(
            'flashCaos',
            'What',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        const imagePath = vscode.Uri.file(
            path.join(context.extensionPath, 'assets', 'images.jpg')
        );
        const imageSrc = panel.webview.asWebviewUri(imagePath);

        panel.webview.html = `
            <!DOCTYPE html>
            <html>
            <body style="margin:0; padding:0; background-color: white; overflow:hidden; height: 100vh; width: 100vw;">
                <div id="container" style="
                    height: 100vh; 
                    width: 100vw; 
                    transition: opacity 2s ease-out;
                    opacity: 1;
                ">
                    <img src="${imageSrc}" style="
                        width: 100vw; 
                        height: 100vh; 
                        object-fit: cover; /* Faz a imagem cobrir tudo sem sobrar bordas */
                        display: block;
                    ">
                </div>
                <script>
                    const container = document.getElementById('container');
                    setTimeout(() => {
                        container.style.opacity = '0';
                    }, 100);
                </script>
            </body>
            </html>
        `;

        setTimeout(() => {
            panel.dispose();
        }, 1500);

        agendarProximaLobotomia();
    }

    function agendarProximaLobotomia() {
        const min = 3000; 
        const max = 30000;
        const tempo = Math.floor(Math.random() * (max - min + 1) + min);
        setTimeout(() => dispararCaos(), tempo);
    }

    agendarProximaLobotomia();
}

exports.activate = activate;