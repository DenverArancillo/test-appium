import type { SelectorMap } from '../../types/common'
import Utils from '../../utils/Utils'

class Header extends Utils {
	private readonly selectors: SelectorMap = {
		logo: {
			android: '~App logo and name',
			ios: '~AppLogo Icons'
		},
		title: {
			android: '~App logo and name',
			ios: '~AppTitle Icons'
		},
		sortButton: {
			android: '~Shows current sorting order and displays available sorting options',
			ios: '-ios class chain:**/XCUIElementTypeButton[`name == "Button"`]'
		},
		androidViewMenu: {
			android: '~View menu'
		},
		androidViewCartButton: {
			android: '~View cart'
		}
	}

	/**
	 * Get the selector value from the provided selector map based on the given selector name.
	 */
	private getSelectorName(selectorName: string): string {
		return this.getSelectorNameFromObject(this.selectors, selectorName)
	}

	/**
	 * Verify that the app header elements are displayed correctly.
	 */
	public async verifyAppHeaderElements(): Promise<void> {
		let appLogoSelector = $(this.getSelectorName('logo'))
		let appTitleSelector = $(this.getSelectorName('title'))
		let appSortButtonSelector = $(this.getSelectorName('sortButton'))

		await expect.soft(appLogoSelector).toBeDisplayed()
		await expect.soft(appTitleSelector).toBeDisplayed()
		await expect.soft(appSortButtonSelector).toBeDisplayed()

		if (this.getDeviceType() === 'android') {
			let androidViewMenuSelector = $(this.getSelectorName('androidViewMenu'))
			let androidViewCartButtonSelector = $(this.getSelectorName('androidViewCartButton'))

			await expect.soft(androidViewMenuSelector).toBeDisplayed()
			await expect.soft(androidViewCartButtonSelector).toBeDisplayed()
		}

		expect.assertSoftFailures()
	}

}

export default Header