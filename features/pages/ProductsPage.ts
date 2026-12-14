import { SelectorMap } from '../../types/common'
import Utils from '../../utils/Utils'

class ProductsPage extends Utils {
	private readonly selectors: SelectorMap = {
		// Android + iOS: same selector on both platforms
		title: {
			default: '~title'
		},

		// Android + iOS: product card elements (match every card, use $$ or .instance(n))
		productImage: {
			default: '~Product Image'
		},
		productName: {
			android: '~Product Title',
			ios: '~Product Name'
		},
		productPrice: {
			default: '~Product Price'
		},

		// Android + iOS: product list container
		productList: {
			android: '~Displays all products of catalog',
			ios: '~Catalog-screen'
		},

		// Android + iOS: every rating star icon, filled or empty
		productStar: {
			android: 'android=new UiSelector().resourceIdMatches(".*:id/start[1-5]IV")',
			ios: '-ios predicate string:name IN {"StarSelected Icons", "StarUnSelected Icons"}'
		},

		// Android only: no iOS equivalent
		androidScrollView: {
			android: '~Scrollview manages views in given screen size'
		},

		// iOS only: no Android equivalent
		iosProductItem: {
			ios: '-ios class chain:**/XCUIElementTypeOther[`name == "ProductItem"`]'
		},
		iosProductStarSelected: {
			ios: '~StarSelected Icons'
		},
		iosProductStarUnselected: {
			ios: '~StarUnSelected Icons'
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
		let productListSelector = $(this.getSelectorName('productList'))
		let productImageSelector = $(this.getSelectorName('productImage'))
		let productNameSelector = $(this.getSelectorName('productName'))
		let productPriceSelector = $(this.getSelectorName('productPrice'))
		let productStarSelector = $(this.getSelectorName('productStar'))

		await expect.soft(titleSelector).toBeDisplayed()
		await expect.soft(productListSelector).toBeDisplayed()
		await expect.soft(productImageSelector).toBeDisplayed()
		await expect.soft(productNameSelector).toBeDisplayed()
		await expect.soft(productPriceSelector).toBeDisplayed()
		await expect.soft(productStarSelector).toBeDisplayed()

		if (this.getDeviceType() === 'android') {
			let androidScrollViewSelector = $(this.getSelectorName('androidScrollView'))

			await expect.soft(androidScrollViewSelector).toBeDisplayed()
		}

		if (this.getDeviceType() === 'ios') {
			let iosProductItemSelector = $(this.getSelectorName('iosProductItem'))

			await expect.soft(iosProductItemSelector).toBeDisplayed()
		}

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
