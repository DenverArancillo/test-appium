import { SelectorMap } from '../../types/common'
import Utils from '../../utils/Utils'

class ProductsPage extends Utils {
	private readonly selectors: SelectorMap = {
		title: {
			default: '~title'
		}
	}

	/**
	 * Get the selector value from the provided selector map based on the given selector name.
	 */
	private getSelectorName(selectorName: string): string {
		return this.getSelectorNameFromObject(this.selectors, selectorName)
	}

	/**
	 * Verify that the products page elements are displayed correctly.
	 */
	public async verifyProductsPageElements(): Promise<void> {
		let titleSelector = $(this.getSelectorName('title'))

		await expect.soft(titleSelector).toBeDisplayed()
		expect.assertSoftFailures()
	}

	// static async verifyWelcomePage(pageNumber: number) {
	// 	switch (pageNumber) {
	// 		case 1:
	// 			await this.verifyWelcomePageOneIsDisplayed()
	// 			break
	// 		case 2:
	// 			await this.verifyWelcomePageTwoIsDisplayed()
	// 			break
	// 		default:
	// 			throw new Error(`Invalid page number: ${pageNumber}`)
	// 	}
	// }

	// static async verifyWelcomePageOneIsDisplayed() {
	// 	let headerText = $('android=new UiSelector().descriptionContains("Track your spending habits with Cashew!")')
	// 	let paragraphText = $('android=new UiSelector().descriptionContains("Enter your daily transactions to gain powerful insights into your spending habits")')
	// 	let previewDemoButton = $('android=new UiSelector().description("Preview Demo")')
		
	// 	await expect.soft(headerText).toBeDisplayed()
	// 	await expect.soft(paragraphText).not.toBeDisplayed()
	// 	await expect.soft(previewDemoButton).toBeDisplayed()
	// 	expect.assertSoftFailures()
	// }

	// static async verifyWelcomePageTwoIsDisplayed() {
	// 	let headerText = $('android=new UiSelector().description("Create a budget\nYou can always edit this later.")')
	// 	let budgetAmountInput = $('android=new UiSelector().description("$0")')
	// 	let budgetPeriodLength = $('android=new UiSelector().description("/ 1")')
	// 	let budgetPeriodStartDate = $('android=new UiSelector().description("beginning \nYesterday")')
	// 	let budgetPeriodDropdown = $('android=new UiSelector().description("month")')
	// 	let changeCurrencyButton = $('android=new UiSelector().description("Change Currency")')

	// 	await expect.soft(headerText).toBeDisplayed()
	// 	await expect.soft(budgetAmountInput).toBeDisplayed()
	// 	await expect.soft(budgetPeriodLength).toBeDisplayed()
	// 	await expect.soft(budgetPeriodStartDate).toBeDisplayed()
	// 	await expect.soft(budgetPeriodDropdown).toBeDisplayed()
	// 	await expect.soft(changeCurrencyButton).toBeDisplayed()
	// 	expect.assertSoftFailures()
	// }

	// static async clickNextButton(pageNumber: number) {
	// 	let instance: number

	// 	if (pageNumber == 1) instance = 9
	// 	else if (pageNumber === 2) instance = 16
	// 	else throw new Error(`Invalid page number: ${pageNumber}`)

	// 	let nextButton = $(`android=new UiSelector().className("android.view.View").instance(${instance})`)
	// 	await nextButton.click()
	// }
}

export default ProductsPage
