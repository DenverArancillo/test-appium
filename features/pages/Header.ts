import type { SelectorMap } from '../../types/common'
import Utils from '../../utils/Utils'

class Header extends Utils {
	private readonly selectors: SelectorMap = {
		appLogo: {
			android: '~App logo and name',
			ios: '~AppLogo Icons'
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
		let appLogoSelector = $(this.getSelectorName('appLogo'))

		await expect.soft(appLogoSelector).toBeDisplayed()
		expect.assertSoftFailures()
	}

}

export default Header