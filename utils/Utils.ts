import type { SelectorMap, ExpandedCapabilities, DeviceTypes } from '../types/common'

class Utils {

	/**
	 * Get the device type (android or ios) from the capabilities metadata.
	 */
	public getDeviceType(): DeviceTypes {
		let expandedCapabilities: ExpandedCapabilities = browser.capabilities
		let metadata = expandedCapabilities['cjson:metadata']

		if (!metadata || !metadata.platform) {
			throw new Error('Platform information is missing in the capabilities metadata.')
		}

		return metadata.platform.name.toLowerCase() as DeviceTypes
	}

	/**
	 * Get the selector value from the provided selector map based on the given selector name.
	 */
	public getSelectorNameFromObject(selectorMap: SelectorMap, selectorName: string): string {
		let deviceType = this.getDeviceType()

		let selectorValue = selectorMap[selectorName]	
		if (!selectorValue) {
			throw new Error(`Selector name "${selectorName}" not found in the provided selector map.`)
		}

		// if no platform is specified, get the default property
		let value = selectorValue[deviceType] || selectorValue.default
		if (!value) {
			throw new Error(`Selector value for "${selectorName}" not found for device type "${deviceType}".`)
		}

		return value
	}
}

export default Utils
