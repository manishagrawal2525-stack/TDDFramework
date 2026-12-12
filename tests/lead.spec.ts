import {PageManager} from "../pages/pageobjectmanager";
import { LoginPage } from "../pages/loginpages";
import { HomePage } from "../pages/homepage";
import {LeadPage} from "../pages/leadpage"
import * as td from "../data/testdata.json";
import { getData  } from '../utils/CSVReader';
import {test, expect} from '../fixture/pomFixture';


test('TC04_Create_Lead_with_manadatory_fields', async ({pom, page }) => {

    //const username = await getData('username');

    //const password = await getData('password');

    //const lp = new LoginPage(page);
    //await lp.navigateToLoginPage();
     await pom.login.navigateToLoginPage();
    
    //await lp.login(getData('username'), getData('password'));
    await pom.login.login(getData('username'), getData('password'));
    //const Hp = new HomePage(page);
    //await Hp.navigateToNewLeadPage();
    await pom.home.navigateToNewLeadPage();
    //let ldp = new LeadPage(page);
    //await ldp.createLeadWihMandatoryFields(getData('Lastname'), getData('Company'));
    await pom.lead.createLeadWihMandatoryFields(getData('Lastname'), getData('Company'));
    //await ldp.verifyLastname(getData('Lastname'));
    await pom.lead.verifyCompany(getData('Company'));
    //await ldp.verifyCompany(getData('Company'));
    await pom.lead.verifyLastname(getData('Lastname'));

});