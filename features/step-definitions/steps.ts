import { Given } from '@wdio/cucumber-framework';
import Page from '../pages/page'

Given('I open the app', async () => {
    await Page.clickOk()
})
