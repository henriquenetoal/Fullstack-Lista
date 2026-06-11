const { Builder, By, until } = require('selenium-webdriver');

async function testarCadastroDeTarefa() {
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get('http://localhost:3000');

        const campoTarefa = await driver.findElement(By.id('descricao'));
        await campoTarefa.sendKeys('Teste automatizado com Selenium');

        const botaoAdicionar = await driver.findElement(By.css('button'));
        await botaoAdicionar.click();

        await driver.wait(
            until.elementLocated(By.xpath("//*[contains(text(), 'Teste automatizado com Selenium')]")),
            5000
        );

        console.log('TESTE PASSOU: tarefa cadastrada com sucesso.');
    } catch (erro) {
        console.error('TESTE FALHOU:', erro);
    } finally {
        await driver.quit();
    }
}

testarCadastroDeTarefa();