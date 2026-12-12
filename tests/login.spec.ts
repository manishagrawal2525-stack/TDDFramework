import {PageManager} from "../pages/pageobjectmanager";
import { LoginPage } from "../pages/loginpages";
import { HomePage } from "../pages/homepage";
import * as td from "../data/testdata.json";
import { getData  } from '../utils/CSVReader';
import {test, expect} from '../fixture/pomFixture'

/*test('TC01_Login_test', async({page}) => {

    const Lp = new LoginPage(page);
    await Lp.navigateToLoginPage();
    await Lp.login(td.TC01_Login_test.username,td.TC01_Login_test.password)
    const Hp = new HomePage(page);
    await Hp.verifyLogout();

}) */

/*test('TC01_Login_Test', async ({ page }) => {

    //const username = await getData('username');

    //const password = await getData('password');

    const lp = new LoginPage(page);

    await lp.navigateToLoginPage();
    await lp.login(getData('username'), getData('password'));

});*/

test('TC01_Login_Test', async ({pom, page }) => {

    //const username = await getData('username');

    //const password = await getData('password');

   // const lp = new LoginPage(page);

    await pom.login.navigateToLoginPage();
    await pom.login.login(getData('username'), getData('password'));
    await pom.home.verifyLogout();

});

test('TC02_Invalid_Login_test', async({pom, page}) => {
    
   // const Lp = new LoginPage(page);
    await pom.login.navigateToLoginPage();
   // await Lp.navigateToLoginPage();
   // await Lp.login(td.TC02_Invalid_Login_test.username,td.TC02_Invalid_Login_test.password)
    await pom.login.login(getData('username'), getData('password'));
    await pom.login.verifyErrorMessage
    //expect (await Lp.verifyErrorMessage()).toBeTruthy();

})

test('validated tittle and logo', async({pom}) => {
    
    
  //  const Lp = new LoginPage(page);
    await pom.login.navigateToLoginPage();
    await pom.login.verifyLogo();
    await pom.login.verifyTitle();
    //await Lp.verifyLogo();
    //await Lp.verifyTitle();

})