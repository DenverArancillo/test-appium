class PreviewDemo {

	static async verifyPreviewDemoIsDisplayed() {
		let selector = 'new UiSelector().descriptionContains("Track your spending habits with Cashew!")';
		let status = $(`android=${selector}`)
		await expect(status).toBeDisplayed()
	}
}

export default PreviewDemo
