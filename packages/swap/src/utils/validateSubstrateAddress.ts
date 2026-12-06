import { validateAddress as isValidSs58Address } from '@polkadot/util-crypto'

const isPublicKeyFormat = (address: string) => address.startsWith('0x')

export const isValidSubstrateAddress = (address: string): boolean => {
  if (isPublicKeyFormat(address)) return true
  try {
    isValidSs58Address(address)
    return true
  } catch {
    return false
  }
}
