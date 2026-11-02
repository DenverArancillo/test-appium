import { Given, When, Then } from '@wdio/cucumber-framework'
import WelcomePage from '../pages/WelcomePage'

Given('I am in the Welcome page 1', async () => {
	await WelcomePage.verifyWelcomePageOneIsDisplayed()
})

When('I click on the Next button on Welcome page {int}', async (pageNumber: number) => {
	await WelcomePage.clickNextButton(pageNumber)
})

Then('I should see the welcome page 2', async () => {
	await WelcomePage.verifyWelcomePageTwoIsDisplayed()
})
