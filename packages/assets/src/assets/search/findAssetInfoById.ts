import { DuplicateAssetIdError } from '../../errors'
import type { TAssetInfo, TCurrency } from '../../types'

export const findAssetInfoById = (assets: TAssetInfo[], assetId: TCurrency) => {
  const id = assetId.toString()
  // ERC-20 asset ids are hex contract addresses and may be provided in a
  // different case (e.g. checksummed) than the one stored in the asset
  // registry, so compare them case-insensitively. Non hex ids keep the
  // previous exact-match behaviour.
  const isErc20Id = id.startsWith('0x')
  const normalizedId = isErc20Id ? id.toLowerCase() : id

  const matches = assets.filter(a => {
    if (isErc20Id && a.assetId?.startsWith('0x')) {
      return a.assetId.toLowerCase() === normalizedId
    }
    return a.assetId === id
  })

  if (matches.length > 1) {
    throw new DuplicateAssetIdError(id)
  }

  return matches[0]
}
