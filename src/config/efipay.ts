import EfiPay from 'sdk-node-apis-efi'
import { config } from './index'

export const efipay = new EfiPay(config.EFI_CONFIG)
